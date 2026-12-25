-- Run on a disposable database after loading the notice migration.
begin;

insert into auth.users (id, email, email_confirmed_at) values
  ('10000000-0000-4000-8000-000000000001', 'notice-one@example.test', now()),
  ('10000000-0000-4000-8000-000000000002', 'notice-two@example.test', now()),
  ('10000000-0000-4000-8000-000000000003', 'notice-advocate@example.test', now());
insert into public.profiles (id, is_admin) values ('10000000-0000-4000-8000-000000000003', true)
on conflict (id) do update set is_admin = excluded.is_admin;
insert into public.legal_notice_advocate (user_id) values ('10000000-0000-4000-8000-000000000003');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);

select set_config('test.legal_notice_id', public.create_legal_notice_request('consumer')::text, true);
select set_config('test.legal_notice_file', current_setting('test.legal_notice_id')
  || '/support/20000000-0000-4000-8000-000000000001.pdf', true);
insert into storage.objects (bucket_id, name) values ('legal-notice-private', current_setting('test.legal_notice_file'));

do $$
begin
  if not exists (select 1 from storage.objects where name = current_setting('test.legal_notice_file')) then
    raise exception 'Owner cannot read their attachment';
  end if;
  begin
    perform public.save_legal_notice_draft(
      current_setting('test.legal_notice_id')::uuid, '{}', 'Synthetic initial draft', true, false, false);
    raise exception 'Submission without consent was accepted';
  exception when raise_exception then
    if sqlerrm <> 'Complete the required fields and both acknowledgements' then raise; end if;
  end;
end
$$;

select public.save_legal_notice_draft(current_setting('test.legal_notice_id')::uuid,
  '{"sender":"Sender","recipient":"Recipient","facts":"Facts","relief":"Relief","replyPeriod":"Requested period"}',
  'Synthetic initial draft', true, true, true);

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000002', true);
do $$
declare
  v_id uuid := current_setting('test.legal_notice_id')::uuid;
begin
  if exists (select 1 from public.legal_notice_requests where id = v_id)
    or exists (select 1 from public.legal_notice_versions where request_id = v_id)
    or exists (select 1 from public.legal_notice_events where request_id = v_id)
    or exists (select 1 from storage.objects where name = current_setting('test.legal_notice_file')) then
    raise exception 'Another client can read notice data';
  end if;
  begin
    insert into storage.objects (bucket_id, name)
      values ('legal-notice-private', v_id || '/support/20000000-0000-4000-8000-000000000002.pdf');
    raise exception 'Another client can upload to the request';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.advance_legal_notice(v_id, 'under_review');
    raise exception 'Another client can move the request';
  exception when insufficient_privilege then null;
  end;
end
$$;

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000003', true);
select public.advance_legal_notice(current_setting('test.legal_notice_id')::uuid, 'under_review');
select public.add_legal_notice_internal_note(current_setting('test.legal_notice_id')::uuid, 'Internal synthetic note');
select public.save_legal_notice_advocate_revision(current_setting('test.legal_notice_id')::uuid, 'Internal synthetic draft');
select public.advance_legal_notice(current_setting('test.legal_notice_id')::uuid,
  'awaiting_client_approval', p_body => 'Synthetic advocate revision');

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);
do $$
declare
  v_id uuid := current_setting('test.legal_notice_id')::uuid;
begin
  if exists (select 1 from public.legal_notice_internal_notes where request_id = v_id) then
    raise exception 'Client can read internal notes';
  end if;
  if exists (select 1 from public.legal_notice_versions where request_id = v_id and version = 2) then
    raise exception 'Client can read an internal revision';
  end if;
  begin
    perform public.advance_legal_notice(v_id, 'approved_by_client', 1);
    raise exception 'Client can approve the wrong revision';
  exception when insufficient_privilege then null;
  end;
  perform public.advance_legal_notice(v_id, 'approved_by_client', 3);
  begin
    perform public.advance_legal_notice(v_id, 'finalised');
    raise exception 'Client can finalise a request';
  exception when insufficient_privilege then null;
  end;
end
$$;

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000003', true);
select public.advance_legal_notice(current_setting('test.legal_notice_id')::uuid, 'finalised');
select set_config('test.legal_notice_proof', current_setting('test.legal_notice_id')
  || '/dispatch/20000000-0000-4000-8000-000000000003.png', true);
insert into storage.objects (bucket_id, name) values ('legal-notice-private', current_setting('test.legal_notice_proof'));

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);
do $$
begin
  if exists (select 1 from storage.objects where name = current_setting('test.legal_notice_proof')) then
    raise exception 'Client can read proof before dispatch is recorded';
  end if;
end
$$;

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000003', true);
select public.advance_legal_notice(current_setting('test.legal_notice_id')::uuid, 'dispatched',
  p_mode => 'post', p_date => current_date, p_tracking => 'SYNTHETIC',
  p_proof => current_setting('test.legal_notice_proof'));

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);
do $$
begin
  if not exists (select 1 from storage.objects where name = current_setting('test.legal_notice_proof')) then
    raise exception 'Owner cannot read proof after dispatch is recorded';
  end if;
end
$$;

set local role anon;
select set_config('request.jwt.claim.sub', '', true);
do $$
begin
  if exists (select 1 from storage.objects where name = current_setting('test.legal_notice_file')) then
    raise exception 'Anonymous user can read private files';
  end if;
  begin
    perform public.create_legal_notice_request('consumer');
    raise exception 'Anonymous user can create requests';
  exception when insufficient_privilege then null;
  end;
end
$$;

set local role service_role;
do $$
declare
  v_job record;
begin
  select * into v_job from public.claim_legal_notice_notifications()
    where audience = 'client' and client_email = 'notice-one@example.test' limit 1;
  if not found then raise exception 'Missing client notification'; end if;
  if exists (select 1 from public.claim_legal_notice_notifications()) then
    raise exception 'Notification leases can be claimed twice';
  end if;
  perform public.finish_legal_notice_notification(v_job.event_id::bigint, v_job.lease, true);
end
$$;

reset role;
rollback;
