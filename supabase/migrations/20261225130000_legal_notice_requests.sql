begin;

create type public.legal_notice_status as enum (
  'draft', 'submitted', 'under_review', 'clarification_needed',
  'awaiting_client_approval', 'approved_by_client', 'finalised', 'dispatched', 'declined'
);

create table public.legal_notice_advocate (
  singleton boolean primary key default true check (singleton),
  user_id uuid unique not null references auth.users(id)
);
alter table public.legal_notice_advocate enable row level security;
revoke all on public.legal_notice_advocate from public, anon, authenticated, service_role;

create table public.legal_notice_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users(id),
  status public.legal_notice_status not null default 'draft',
  category text not null check (category in ('recovery', 'cheque_dishonour', 'consumer', 'property', 'employment', 'other')),
  intake jsonb not null default '{}',
  approved_version integer,
  client_message text,
  consent_at timestamptz,
  consent_revision text,
  dispatch_mode text,
  dispatch_date date,
  dispatch_tracking text,
  dispatch_proof text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index legal_notice_requests_client_created_idx
  on public.legal_notice_requests (client_id, created_at);

create table public.legal_notice_versions (
  request_id uuid not null references public.legal_notice_requests(id) on delete cascade,
  version integer not null check (version > 0),
  body text not null check (length(btrim(body)) between 1 and 20000),
  author_id uuid not null references auth.users(id),
  client_visible boolean not null,
  created_at timestamptz not null default now(),
  primary key (request_id, version)
);

alter table public.legal_notice_requests add constraint legal_notice_approved_version_fk
  foreign key (id, approved_version) references public.legal_notice_versions(request_id, version);

create table public.legal_notice_events (
  id bigint generated always as identity primary key,
  request_id uuid not null references public.legal_notice_requests(id) on delete cascade,
  actor_id uuid not null references auth.users(id),
  status public.legal_notice_status not null,
  version integer,
  created_at timestamptz not null default now()
);

create table public.legal_notice_internal_notes (
  id bigint generated always as identity primary key,
  request_id uuid not null references public.legal_notice_requests(id) on delete cascade,
  author_id uuid not null references auth.users(id),
  body text not null check (length(btrim(body)) between 1 and 4000),
  created_at timestamptz not null default now()
);

create table public.legal_notice_notification_queue (
  event_id bigint primary key references public.legal_notice_events(id) on delete cascade,
  audience text not null check (audience in ('advocate', 'client')),
  attempts integer not null default 0,
  available_at timestamptz not null default now(),
  lease uuid,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create index legal_notice_notification_pending_idx
  on public.legal_notice_notification_queue (available_at) where sent_at is null;

alter table public.legal_notice_requests enable row level security;
alter table public.legal_notice_versions enable row level security;
alter table public.legal_notice_events enable row level security;
alter table public.legal_notice_internal_notes enable row level security;
alter table public.legal_notice_notification_queue enable row level security;

revoke all on public.legal_notice_requests, public.legal_notice_versions, public.legal_notice_events,
  public.legal_notice_internal_notes, public.legal_notice_notification_queue from public, anon, authenticated;
grant select on public.legal_notice_requests, public.legal_notice_versions, public.legal_notice_events,
  public.legal_notice_internal_notes to authenticated;

create function public.is_legal_notice_advocate()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.legal_notice_advocate a
    join public.profiles p on p.id = a.user_id
    where a.user_id = auth.uid() and p.is_admin is true
  )
$$;

revoke all on function public.is_legal_notice_advocate() from public, anon, authenticated;
grant execute on function public.is_legal_notice_advocate() to authenticated;

create policy legal_notice_request_read on public.legal_notice_requests
  for select to authenticated using (
    client_id = (select auth.uid()) or (status <> 'draft' and (select public.is_legal_notice_advocate()))
  );

create policy legal_notice_version_read on public.legal_notice_versions
  for select to authenticated using (exists (
    select 1 from public.legal_notice_requests r where r.id = request_id and
      (public.is_legal_notice_advocate() or (r.client_id = auth.uid() and client_visible))
  ));

create policy legal_notice_event_read on public.legal_notice_events
  for select to authenticated using (exists (
    select 1 from public.legal_notice_requests r where r.id = request_id
  ));

create policy legal_notice_internal_note_read on public.legal_notice_internal_notes
  for select to authenticated using (exists (
    select 1 from public.legal_notice_requests r where r.id = request_id
      and r.status <> 'draft' and public.is_legal_notice_advocate()
  ));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('legal-notice-private', 'legal-notice-private', false, 10485760, array['application/pdf','image/jpeg','image/png']);

create function public.can_read_legal_notice_attachment(p_name text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.legal_notice_requests r
    where r.id::text = split_part(p_name, '/', 1)
      and (r.client_id = auth.uid() or (r.status <> 'draft' and public.is_legal_notice_advocate()))
      and (split_part(p_name, '/', 2) = 'support'
        or (split_part(p_name, '/', 2) = 'dispatch'
            and ((r.status <> 'draft' and public.is_legal_notice_advocate()) or r.status = 'dispatched')))
  )
$$;

create function public.can_upload_legal_notice_attachment(p_name text)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  v_request public.legal_notice_requests;
  v_folder text := split_part(p_name, '/', 2);
begin
  if p_name is null or p_name !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/(support|dispatch)/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|jpg|png)$' then
    return false;
  end if;
  select * into v_request from public.legal_notice_requests
    where id = split_part(p_name, '/', 1)::uuid
      and (
        (v_folder = 'support' and client_id = auth.uid() and status in ('draft', 'clarification_needed'))
        or (v_folder = 'dispatch' and status = 'finalised' and public.is_legal_notice_advocate())
      ) for update;
  if not found then return false; end if;
  return (select count(*) from storage.objects
    where bucket_id = 'legal-notice-private' and name like v_request.id::text || '/' || v_folder || '/%') < 10;
end
$$;

revoke all on function public.can_read_legal_notice_attachment(text),
  public.can_upload_legal_notice_attachment(text) from public, anon, authenticated;
grant execute on function public.can_read_legal_notice_attachment(text),
  public.can_upload_legal_notice_attachment(text) to authenticated;

create policy legal_notice_attachment_read on storage.objects
  for select to authenticated using (
    bucket_id = 'legal-notice-private'
  );

create policy legal_notice_attachment_upload on storage.objects
  for insert to authenticated with check (
    bucket_id = 'legal-notice-private'
  );

-- Restrictive policies keep legacy permissive storage policies from opening this bucket.
create policy legal_notice_attachment_read_guard on storage.objects as restrictive
  for select to authenticated using (
    bucket_id <> 'legal-notice-private' or public.can_read_legal_notice_attachment(name)
  );
create policy legal_notice_attachment_upload_guard on storage.objects as restrictive
  for insert to authenticated with check (
    bucket_id <> 'legal-notice-private' or public.can_upload_legal_notice_attachment(name)
  );
create policy legal_notice_attachment_anon_guard on storage.objects as restrictive
  for all to anon using (bucket_id <> 'legal-notice-private') with check (bucket_id <> 'legal-notice-private');
create policy legal_notice_attachment_update_guard on storage.objects as restrictive
  for update to authenticated using (bucket_id <> 'legal-notice-private') with check (bucket_id <> 'legal-notice-private');
create policy legal_notice_attachment_delete_guard on storage.objects as restrictive
  for delete to authenticated using (bucket_id <> 'legal-notice-private');

create function public.create_legal_notice_request(p_category text)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
  v_request uuid;
begin
  if v_actor is null or not exists (
    select 1 from auth.users where id = v_actor and email_confirmed_at is not null
  ) then
    raise exception 'Verify your email to create a request' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('legal_notice:' || v_actor::text, 0));
  if (select count(*) from public.legal_notice_requests
      where client_id = v_actor and created_at >= now() - interval '1 hour') >= 5 then
    raise exception 'Too many new requests. Try again later.';
  end if;
  insert into public.legal_notice_requests (client_id, category)
    values (v_actor, p_category) returning id into v_request;
  return v_request;
end
$$;

create function public.save_legal_notice_draft(
  p_request uuid, p_intake jsonb, p_body text, p_submit boolean default false,
  p_acknowledged boolean default false, p_consented boolean default false
)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
  v_request public.legal_notice_requests;
  v_version integer;
  v_event bigint;
begin
  select * into v_request from public.legal_notice_requests
    where id = p_request and client_id = v_actor for update;
  if not found or v_request.status not in ('draft', 'clarification_needed') then
    raise exception 'Request is unavailable for editing' using errcode = '42501';
  end if;
  if p_intake is null or jsonb_typeof(p_intake) <> 'object' or octet_length(p_intake::text) > 24000 then
    raise exception 'Invalid intake details';
  end if;
  if exists (
    select 1 from jsonb_each(p_intake) entry
    where entry.key not in (
      'sender', 'recipient', 'facts', 'amount', 'dates', 'relief', 'replyPeriod',
      'chequeDate', 'memoDate', 'memoReceivedDate'
    ) or jsonb_typeof(entry.value) <> 'string'
  ) then
    raise exception 'Invalid intake field';
  end if;
  if p_submit is true and (
    p_acknowledged is not true or p_consented is not true
    or exists (
      select 1 from unnest(array['sender','recipient','facts','relief','replyPeriod']) field
      where nullif(btrim(p_intake->>field), '') is null
    )
    or (v_request.category = 'cheque_dishonour' and exists (
      select 1 from unnest(array['chequeDate','memoDate','memoReceivedDate']) field
      where coalesce(p_intake->>field, '') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
    ))
  ) then
    raise exception 'Complete the required fields and both acknowledgements';
  end if;
  if p_submit is true and v_request.category = 'cheque_dishonour' then
    perform (p_intake->>'chequeDate')::date, (p_intake->>'memoDate')::date, (p_intake->>'memoReceivedDate')::date;
  end if;
  if (select count(*) from public.legal_notice_versions
      where request_id = p_request and created_at >= now() - interval '1 hour') >= 30 then
    raise exception 'Too many draft revisions. Try again later.';
  end if;
  select coalesce(max(version), 0) + 1 into v_version from public.legal_notice_versions
    where request_id = p_request;
  insert into public.legal_notice_versions (request_id, version, body, author_id, client_visible)
    values (p_request, v_version, p_body, v_actor, true);
  update public.legal_notice_requests set intake = p_intake, updated_at = now()
    where id = p_request;
  if p_submit is true then
    update public.legal_notice_requests set status = 'submitted', client_message = null,
      consent_at = now(), consent_revision = 'notice-consent-v1' where id = p_request;
    insert into public.legal_notice_events (request_id, actor_id, status, version)
      values (p_request, v_actor, 'submitted', v_version) returning id into v_event;
    insert into public.legal_notice_notification_queue (event_id, audience) values (v_event, 'advocate');
  end if;
  return v_version;
end
$$;

create function public.advance_legal_notice(
  p_request uuid, p_next public.legal_notice_status, p_version integer default null,
  p_body text default null, p_message text default null, p_mode text default null,
  p_date date default null, p_tracking text default null, p_proof text default null
)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
  v_advocate boolean := public.is_legal_notice_advocate();
  v_request public.legal_notice_requests;
  v_version integer;
  v_event bigint;
begin
  select * into v_request from public.legal_notice_requests
    where id = p_request and (client_id = v_actor or v_advocate) for update;
  if not found or p_next is null then
    raise exception 'Request is unavailable' using errcode = '42501';
  end if;

  select max(version) into v_version from public.legal_notice_versions where request_id = p_request;
  if p_next = 'approved_by_client' then
    if v_request.client_id <> v_actor or v_request.status <> 'awaiting_client_approval'
      or p_version is null or p_version <> v_version or not exists (
        select 1 from public.legal_notice_versions
        where request_id = p_request and version = p_version and client_visible
      ) then
      raise exception 'Only the client may approve the version awaiting approval' using errcode = '42501';
    end if;
    update public.legal_notice_requests set approved_version = p_version where id = p_request;
  elsif not v_advocate then
    raise exception 'Advocate access required' using errcode = '42501';
  elsif p_next = 'under_review' and v_request.status = 'submitted' then
    null;
  elsif p_next = 'clarification_needed' and v_request.status in ('submitted', 'under_review', 'awaiting_client_approval') then
    if p_message is null or length(btrim(p_message)) not between 1 and 4000 then
      raise exception 'Add a clarification message between 1 and 4000 characters';
    end if;
  elsif p_next = 'awaiting_client_approval' and v_request.status = 'under_review' then
    v_version := coalesce(v_version, 0) + 1;
    insert into public.legal_notice_versions (request_id, version, body, author_id, client_visible)
      values (p_request, v_version, p_body, v_actor, true);
  elsif p_next = 'finalised' and v_request.status = 'approved_by_client'
    and v_request.approved_version = v_version then
    null;
  elsif p_next = 'dispatched' and v_request.status = 'finalised' then
    if p_mode is null or p_mode not in ('post', 'courier', 'email', 'hand_delivery', 'other')
      or p_date is null or p_date > current_date
      or nullif(btrim(p_tracking), '') is null or length(p_tracking) > 200
      or p_proof is null or p_proof not like p_request::text || '/dispatch/%'
      or not exists (
        select 1 from storage.objects where bucket_id = 'legal-notice-private' and name = p_proof
      ) then
      raise exception 'Record a valid mode, date, reference and proof';
    end if;
    update public.legal_notice_requests set dispatch_mode = p_mode, dispatch_date = p_date,
      dispatch_tracking = btrim(p_tracking), dispatch_proof = p_proof where id = p_request;
  elsif p_next = 'declined' and v_request.status in (
    'submitted', 'under_review', 'clarification_needed', 'awaiting_client_approval', 'approved_by_client'
  ) then
    null;
  else
    raise exception 'This status change is unavailable' using errcode = '42501';
  end if;

  update public.legal_notice_requests set status = p_next, updated_at = now(),
    client_message = case when p_next = 'clarification_needed' then btrim(p_message) else null end
    where id = p_request;
  insert into public.legal_notice_events (request_id, actor_id, status, version)
    values (p_request, v_actor, p_next, v_version) returning id into v_event;
  insert into public.legal_notice_notification_queue (event_id, audience)
    values (v_event, case when p_next = 'approved_by_client' then 'advocate' else 'client' end);
end
$$;

create function public.add_legal_notice_internal_note(p_request uuid, p_body text)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.is_legal_notice_advocate() or not exists (
    select 1 from public.legal_notice_requests where id = p_request and status <> 'draft'
  ) then
    raise exception 'Advocate access required' using errcode = '42501';
  end if;
  insert into public.legal_notice_internal_notes (request_id, author_id, body)
    values (p_request, auth.uid(), p_body);
end
$$;

create function public.save_legal_notice_advocate_revision(p_request uuid, p_body text)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  v_version integer;
begin
  if not public.is_legal_notice_advocate() then
    raise exception 'Advocate access required' using errcode = '42501';
  end if;
  perform 1 from public.legal_notice_requests where id = p_request and status = 'under_review' for update;
  if not found then
    raise exception 'Request is unavailable for review' using errcode = '42501';
  end if;
  select coalesce(max(version), 0) + 1 into v_version from public.legal_notice_versions where request_id = p_request;
  insert into public.legal_notice_versions (request_id, version, body, author_id, client_visible)
    values (p_request, v_version, p_body, auth.uid(), false);
  update public.legal_notice_requests set updated_at = now() where id = p_request;
  return v_version;
end
$$;

create function public.claim_legal_notice_notifications()
returns table (event_id text, audience text, client_email text, lease uuid)
language sql security definer set search_path = ''
as $$
  with ready as (
    select q.event_id from public.legal_notice_notification_queue q
    where q.sent_at is null and q.available_at <= now() and q.attempts < 6
    order by q.available_at, q.event_id
    limit 10 for update skip locked
  ), leased as (
    update public.legal_notice_notification_queue q
    set attempts = q.attempts + 1, available_at = now() + interval '2 minutes', lease = gen_random_uuid()
    from ready where q.event_id = ready.event_id
    returning q.event_id, q.audience, q.lease
  )
  select l.event_id::text, l.audience, case when l.audience = 'client' then u.email::text end, l.lease
  from leased l
  join public.legal_notice_events e on e.id = l.event_id
  join public.legal_notice_requests r on r.id = e.request_id
  join auth.users u on u.id = r.client_id
$$;

create function public.finish_legal_notice_notification(p_event_id bigint, p_lease uuid, p_sent boolean)
returns void
language sql security definer set search_path = ''
as $$
  update public.legal_notice_notification_queue
  set sent_at = case when p_sent then now() end, lease = null,
      available_at = now() + interval '5 minutes' * attempts
  where event_id = p_event_id and lease = p_lease and sent_at is null
$$;

revoke all on function public.create_legal_notice_request(text),
  public.save_legal_notice_draft(uuid, jsonb, text, boolean, boolean, boolean),
  public.advance_legal_notice(uuid, public.legal_notice_status, integer, text, text, text, date, text, text),
  public.add_legal_notice_internal_note(uuid, text),
  public.save_legal_notice_advocate_revision(uuid, text) from public, anon, authenticated;
grant execute on function public.create_legal_notice_request(text),
  public.save_legal_notice_draft(uuid, jsonb, text, boolean, boolean, boolean),
  public.advance_legal_notice(uuid, public.legal_notice_status, integer, text, text, text, date, text, text),
  public.add_legal_notice_internal_note(uuid, text),
  public.save_legal_notice_advocate_revision(uuid, text) to authenticated;

revoke all on function public.claim_legal_notice_notifications(),
  public.finish_legal_notice_notification(bigint, uuid, boolean) from public, anon, authenticated;
grant execute on function public.claim_legal_notice_notifications(),
  public.finish_legal_notice_notification(bigint, uuid, boolean) to service_role;

commit;
