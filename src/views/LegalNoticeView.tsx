import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
  draftNotice, draftNoticeLabel, emptyNoticeIntake, noticeCategories, noticeDisclaimer,
  noticePrivacyConsent, noticeStatuses,
} from '../lib/legalNotice';
import type { NoticeCategory, NoticeIntake, NoticeStatus } from '../lib/legalNotice';

const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900';
const buttonClass = 'rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50';
const secondaryClass = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 disabled:opacity-50';
const bucket = 'legal-notice-private';
const supportedTypes = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png' } as const;

type NoticeRequest = {
  id: string;
  status: NoticeStatus;
  category: NoticeCategory;
  intake: Partial<NoticeIntake>;
  updated_at: string;
  client_message: string | null;
  approved_version: number | null;
  dispatch_mode: string | null;
  dispatch_date: string | null;
  dispatch_tracking: string | null;
  dispatch_proof: string | null;
};
type Version = { version: number; body: string; created_at: string; client_visible: boolean };
type HistoryEvent = { id: number; status: NoticeStatus; created_at: string };
type InternalNote = { id: number; body: string };
type TurnstileWidget = {
  render: (element: HTMLElement, options: {
    sitekey: string; callback: (token: string) => void;
    'expired-callback': () => void; 'error-callback': () => void;
  }) => string;
  remove: (id: string) => void;
};

function messageOf(error: unknown) {
  if (typeof error === 'object' && error && 'message' in error && typeof error.message === 'string') return error.message;
  return 'The request could not be completed. Please try again.';
}

function NoticePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex-grow bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-5 text-3xl font-bold text-slate-950">{title}</h1>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block space-y-1 text-sm font-medium text-slate-800"><span>{label}</span>{children}</label>;
}

function Captcha({ siteKey, onToken }: { siteKey: string; onToken: (value: string) => void }) {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const browser = window as Window & { turnstile?: TurnstileWidget };
    const element = mount.current;
    if (!element) return;
    let widget: string | undefined;
    const render = () => {
      widget = browser.turnstile?.render(element, {
        sitekey: siteKey, callback: onToken,
        'expired-callback': () => onToken(''), 'error-callback': () => onToken(''),
      });
    };
    const script = browser.turnstile ? null : document.createElement('script');
    if (script) {
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.addEventListener('load', render);
      document.head.append(script);
    } else render();
    return () => {
      if (widget) browser.turnstile?.remove(widget);
      script?.remove();
    };
  }, [onToken, siteKey]);
  return <div ref={mount} />;
}

function NoticeSignIn() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [token, setToken] = useState('');
  const [captchaAttempt, setCaptchaAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const siteKey = import.meta.env.VITE_LEGAL_NOTICE_TURNSTILE_SITE_KEY as string | undefined;

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (sent) {
        const { error: failure } = await supabase.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: 'email' });
        if (failure) throw failure;
      } else {
        if (!token) throw new Error('Complete the verification challenge.');
        const { error: failure } = await supabase.auth.signInWithOtp({
          email: email.trim(), options: { captchaToken: token },
        });
        if (failure) throw failure;
        setSent(true);
      }
    } catch (failure) {
      setError(messageOf(failure));
    } finally {
      if (!sent) {
        setToken('');
        setCaptchaAttempt(value => value + 1);
      }
      setBusy(false);
    }
  }

  if (!siteKey) return <p className="text-slate-700">Online identity verification is currently unavailable.</p>;
  return (
    <form className="max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-5" onSubmit={signIn}>
      <p className="text-slate-700">Verify your email address to start or view a request.</p>
      <Field label="Email address">
        <input className={inputClass} type="email" value={email} readOnly={sent} required
          onChange={event => setEmail(event.target.value)} autoComplete="email" />
      </Field>
      {sent ? <Field label="Code sent to your email">
        <input className={inputClass} value={code} onChange={event => setCode(event.target.value)}
          inputMode="numeric" autoComplete="one-time-code" required />
      </Field> : <Captcha key={captchaAttempt} siteKey={siteKey} onToken={setToken} />}
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button className={buttonClass} disabled={busy || (!sent && !token)}>{sent ? 'Verify code' : 'Email verification code'}</button>
        {sent && <button type="button" className={secondaryClass} disabled={busy} onClick={() => {
          setSent(false); setCode(''); setError('');
        }}>Use a different email or request a new code</button>}
      </div>
    </form>
  );
}

async function uploadFile(id: string, folder: 'support' | 'dispatch', file: File) {
  const extension = supportedTypes[file.type as keyof typeof supportedTypes];
  if (!extension || file.size > 10 * 1024 * 1024 || file.size === 0) {
    throw new Error('Choose a PDF, JPG, or PNG attachment up to 10 MB.');
  }
  const path = `${id}/${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  return path;
}

function PrivateDownload({ path, label, onFailure }: { path: string; label: string; onFailure: (error: string) => void }) {
  async function download() {
    const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, 60, { download: true });
    if (error) onFailure(messageOf(error));
    else {
      const link = document.createElement('a');
      link.href = data.signedUrl;
      link.rel = 'noreferrer';
      link.click();
    }
  }
  return <button type="button" className="text-sm font-medium text-slate-800 underline" onClick={() => void download()}>{label}</button>;
}

function NoticeDetails({ request, advocate, onUpdate }: {
  request: NoticeRequest; advocate: boolean; onUpdate: () => void;
}) {
  const editable = !advocate && (request.status === 'draft' || request.status === 'clarification_needed');
  const [step, setStep] = useState(0);
  const [intake, setIntake] = useState<NoticeIntake>({ ...emptyNoticeIntake, ...request.intake });
  const [body, setBody] = useState('');
  const [versions, setVersions] = useState<Version[]>([]);
  const [history, setHistory] = useState<HistoryEvent[]>([]);
  const [notes, setNotes] = useState<InternalNote[]>([]);
  const [files, setFiles] = useState<string[]>([]);
  const [acknowledged, setAcknowledged] = useState(false);
  const [consented, setConsented] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');
  const [internalNote, setInternalNote] = useState('');
  const [dispatchMode, setDispatchMode] = useState('post');
  const [dispatchDate, setDispatchDate] = useState('');
  const [dispatchTracking, setDispatchTracking] = useState('');
  const [dispatchFile, setDispatchFile] = useState<File | null>(null);
  const [dispatchProof, setDispatchProof] = useState('');
  const [busy, setBusy] = useState(false);
  const [versionLoading, setVersionLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [refresh, setRefresh] = useState(0);
  const latest = versions[0];

  useEffect(() => {
    let active = true;
    async function load() {
      const [drafts, timeline, attachments, internal] = await Promise.all([
        supabase.from('legal_notice_versions').select('version, body, created_at, client_visible')
          .eq('request_id', request.id).order('version', { ascending: false }),
        supabase.from('legal_notice_events').select('id, status, created_at')
          .eq('request_id', request.id).order('id', { ascending: false }),
        supabase.storage.from(bucket).list(`${request.id}/support`),
        advocate ? supabase.from('legal_notice_internal_notes').select('id, body')
          .eq('request_id', request.id).order('id', { ascending: false }) : null,
      ]);
      if (!active) return;
      const failure = drafts.error ?? timeline.error ?? attachments.error ?? internal?.error;
      if (failure) setError(messageOf(failure));
      if (drafts.data) {
        setVersions(drafts.data);
        setBody(existing => existing || drafts.data[0]?.body || '');
      }
      if (timeline.data) setHistory(timeline.data);
      if (attachments.data) setFiles(attachments.data.flatMap(file => file.id ? [file.name] : []));
      if (internal?.data) setNotes(internal.data);
      setVersionLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [advocate, request.id, refresh]);

  async function action(work: () => Promise<void>, success: string) {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await work();
      setMessage(success);
      setRefresh(value => value + 1);
      onUpdate();
    } catch (failure) {
      setError(messageOf(failure));
    } finally {
      setBusy(false);
    }
  }

  async function saveDraft(submit: boolean) {
    const draft = body.trim() || draftNotice(request.category, intake);
    if (!draft) throw new Error('Enter intake details to prepare a draft.');
    const { error: failure } = await supabase.rpc('save_legal_notice_draft', {
      p_request: request.id, p_intake: intake, p_body: draft, p_submit: submit,
      p_acknowledged: acknowledged, p_consented: consented,
    });
    if (failure) throw failure;
  }

  async function advance(next: NoticeStatus, values: Record<string, string | number> = {}) {
    const { error: failure } = await supabase.rpc('advance_legal_notice', { p_request: request.id, p_next: next, ...values });
    if (failure) throw failure;
  }

  function change(field: keyof NoticeIntake, value: string) {
    setIntake(previous => ({ ...previous, [field]: value }));
  }

  function intakeField(field: keyof NoticeIntake, label: string, options: { multiline?: boolean; date?: boolean } = {}) {
    return <Field key={field} label={label}>{options.multiline
      ? <textarea className={inputClass} value={intake[field]} rows={4} maxLength={8000}
        onChange={event => change(field, event.target.value)} />
      : <input className={inputClass} value={intake[field]} type={options.date ? 'date' : 'text'} maxLength={800}
        onChange={event => change(field, event.target.value)} />}</Field>;
  }

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold text-slate-950">{noticeCategories[request.category]}</h2>
        <span className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-800">{noticeStatuses[request.status]}</span>
      </header>
      {advocate && request.category === 'cheque_dishonour' &&
        <p className="rounded-lg bg-amber-50 p-3 font-medium text-amber-950">Cheque dishonour — review the cheque and return memo dates promptly.</p>}
      {request.client_message && <p className="whitespace-pre-wrap rounded-lg bg-amber-50 p-3 text-slate-900">{request.client_message}</p>}
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="text-sm text-green-800">{message}</p>}
      {versionLoading && <p role="status">Loading request details…</p>}

      {editable && <fieldset disabled={busy || versionLoading} className="space-y-4">
        <legend className="mb-3 font-semibold text-slate-950">{['Parties', 'Facts and requested relief', 'Draft and submission'][step]}</legend>
        {step === 0 && <>
          {intakeField('sender', 'Sender name and address', { multiline: true })}
          {intakeField('recipient', 'Recipient name and address', { multiline: true })}
        </>}
        {step === 1 && <>
          {intakeField('facts', 'What happened, in date order', { multiline: true })}
          {intakeField('dates', 'Other relevant dates')}
          {intakeField('amount', 'Amount, if applicable')}
          {request.category === 'cheque_dishonour' && <>
            {intakeField('chequeDate', 'Cheque date', { date: true })}
            {intakeField('memoDate', 'Return memo date', { date: true })}
            {intakeField('memoReceivedDate', 'Date you received the return memo', { date: true })}
          </>}
          {intakeField('relief', 'What you want the recipient to do', { multiline: true })}
          {intakeField('replyPeriod', 'Requested reply period')}
        </>}
        {step === 2 && <div className="space-y-4">
          <p className="text-sm font-bold text-amber-950">{draftNoticeLabel}</p>
          <button type="button" className={secondaryClass} onClick={() => setBody(draftNotice(request.category, intake))}>
            {body ? 'Replace draft with current form details' : 'Generate draft from form details'}
          </button>
          <Field label="Editable draft">
            <textarea className={inputClass} rows={10} maxLength={20000} value={body} onChange={event => setBody(event.target.value)} />
          </Field>
          <label className="flex items-start gap-2 text-sm text-slate-800"><input className="mt-1" type="checkbox"
            checked={acknowledged} onChange={event => setAcknowledged(event.target.checked)} />{noticeDisclaimer}</label>
          <label className="flex items-start gap-2 text-sm text-slate-800"><input className="mt-1" type="checkbox"
            checked={consented} onChange={event => setConsented(event.target.checked)} />{noticePrivacyConsent}</label>
          <Link className="text-sm underline" to="/privacy">Website privacy policy</Link>
          <div><button type="button" className={buttonClass} disabled={!acknowledged || !consented}
            onClick={() => void action(() => saveDraft(true), 'Submitted for advocate review.')}>Submit for advocate review</button></div>
        </div>}
        <div className="flex flex-wrap gap-2">
          {step > 0 && <button type="button" className={secondaryClass} onClick={() => setStep(step - 1)}>Back</button>}
          {step < 2 && <button type="button" className={buttonClass} onClick={() => {
            if (step === 1 && !body) setBody(draftNotice(request.category, intake));
            setStep(step + 1);
          }}>Continue</button>}
          <button type="button" className={secondaryClass} onClick={() => void action(() => saveDraft(false), 'Draft saved.')}>Save draft</button>
        </div>
      </fieldset>}

      {advocate && <details>
        <summary className="cursor-pointer font-semibold text-slate-950">Client intake details</summary>
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-800">{draftNotice(request.category, { ...emptyNoticeIntake, ...request.intake })}</p>
      </details>}

      <div className="space-y-2">
        <h3 className="font-semibold text-slate-950">Supporting documents</h3>
        {files.length === 0 && <p className="text-sm text-slate-600">No supporting documents attached.</p>}
        {files.map((file, index) => <div key={file}><PrivateDownload path={`${request.id}/support/${file}`}
          label={`Download document ${index + 1} (${file.split('.').at(-1)?.toUpperCase()})`} onFailure={setError} /></div>)}
        {editable && <Field label="Attach a PDF, JPG, or PNG up to 10 MB">
          <input className={inputClass} type="file" accept="application/pdf,image/jpeg,image/png" disabled={busy}
            onChange={event => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) void action(async () => { await uploadFile(request.id, 'support', file); }, 'Document attached.');
            }} />
        </Field>}
      </div>

      {!editable && latest && <>
        <h3 className="font-semibold">Notice versions</h3>
        {versions.map((version, index) => <details key={version.version} open={index === 0 || undefined}>
          <summary className="cursor-pointer text-sm font-medium">Version {version.version}
            {version.version === request.approved_version ? ' — approved by client' : ''}
            {advocate && !version.client_visible ? ' — internal' : ''}
          </summary>
          <div className="mt-2 rounded-lg bg-slate-50 p-4 text-sm text-slate-800">
            <p className="font-bold text-amber-950">
              {version.version === request.approved_version && ['finalised', 'dispatched'].includes(request.status)
                ? noticeStatuses[request.status] : draftNoticeLabel}
            </p>
            <p className="mt-2 whitespace-pre-wrap break-words">{version.body}</p>
          </div>
        </details>)}
        {!advocate && request.status === 'awaiting_client_approval' && <button className={buttonClass} disabled={busy}
          onClick={() => void action(() => advance('approved_by_client', { p_version: latest.version }), 'The displayed version was approved.')}>
          Approve version {latest.version}
        </button>}
      </>}

      {!!history.length && <details>
        <summary className="cursor-pointer font-semibold">Status history</summary>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {history.map(item => <li key={item.id}>{noticeStatuses[item.status]} · {new Date(item.created_at).toLocaleString()}</li>)}
        </ul>
      </details>}

      {request.dispatch_proof && <div className="space-y-2">
        <h3 className="font-semibold">Dispatch record</h3>
        <p className="text-sm">Mode {request.dispatch_mode?.replaceAll('_', ' ')} · Date {request.dispatch_date} · Reference {request.dispatch_tracking}</p>
        <PrivateDownload path={request.dispatch_proof} label="Download dispatch proof" onFailure={setError} />
      </div>}

      {advocate && <fieldset disabled={busy || versionLoading} className="space-y-4 border-t border-slate-200 pt-4">
        <legend className="pr-2 font-semibold">Advocate review</legend>
        {request.status === 'submitted' && <button className={buttonClass} onClick={() => void action(
          () => advance('under_review'), 'Review started.')}>Start review</button>}
        {request.status === 'under_review' && <div className="space-y-2">
          <Field label="Revised draft"><textarea className={inputClass} rows={8} maxLength={20000}
            value={body} onChange={event => setBody(event.target.value)} /></Field>
          <div className="flex flex-wrap gap-2">
            <button className={secondaryClass} disabled={!body.trim()} onClick={() => void action(async () => {
              const result = await supabase.rpc('save_legal_notice_advocate_revision', { p_request: request.id, p_body: body });
              if (result.error) throw result.error;
            }, 'Internal revision saved.')}>Save internal revision</button>
            <button className={buttonClass} disabled={!body.trim()} onClick={() => void action(
              () => advance('awaiting_client_approval', { p_body: body }), 'Revision shared for client approval.')}>Request client approval</button>
          </div>
        </div>}
        {['submitted', 'under_review', 'awaiting_client_approval'].includes(request.status) && <div className="space-y-2">
          <Field label="Clarification for the client"><textarea className={inputClass} rows={3} maxLength={4000}
            value={reviewMessage} onChange={event => setReviewMessage(event.target.value)} /></Field>
          <button className={secondaryClass} disabled={!reviewMessage.trim()} onClick={() => void action(
            () => advance('clarification_needed', { p_message: reviewMessage }), 'Clarification requested.')}>Request clarification</button>
        </div>}
        {request.status === 'approved_by_client' && <button className={buttonClass} onClick={() => void action(
          () => advance('finalised'), 'Approved notice finalised.')}>Finalise approved notice</button>}
        {request.status === 'finalised' && <div className="space-y-2">
          <p className="text-sm text-slate-700">Record a notice already dispatched by the chambers.</p>
          <Field label="Dispatch mode"><select className={inputClass} value={dispatchMode} onChange={event => setDispatchMode(event.target.value)}>
            <option value="post">Post</option><option value="courier">Courier</option><option value="email">Email</option>
            <option value="hand_delivery">Hand delivery</option><option value="other">Other</option>
          </select></Field>
          <Field label="Dispatch date"><input className={inputClass} type="date" value={dispatchDate} onChange={event => setDispatchDate(event.target.value)} /></Field>
          <Field label="Tracking number or reference"><input className={inputClass} maxLength={200}
            value={dispatchTracking} onChange={event => setDispatchTracking(event.target.value)} /></Field>
          <Field label="Proof of dispatch"><input className={inputClass} type="file" accept="application/pdf,image/jpeg,image/png"
            onChange={event => { setDispatchProof(''); setDispatchFile(event.target.files?.[0] ?? null); }} /></Field>
          <button className={buttonClass} disabled={!dispatchDate || !dispatchTracking.trim() || (!dispatchFile && !dispatchProof)}
            onClick={() => void action(async () => {
              const proof = dispatchProof || (dispatchFile && await uploadFile(request.id, 'dispatch', dispatchFile));
              if (!proof) throw new Error('Attach proof of dispatch.');
              setDispatchProof(proof);
              await advance('dispatched', { p_mode: dispatchMode, p_date: dispatchDate, p_tracking: dispatchTracking, p_proof: proof });
            }, 'Dispatch recorded.')}>Record dispatch</button>
        </div>}
        {['submitted', 'under_review', 'clarification_needed', 'awaiting_client_approval', 'approved_by_client'].includes(request.status)
          && <button className={secondaryClass} onClick={() => {
            if (window.confirm('Decline this request?')) void action(() => advance('declined'), 'Request declined.');
          }}>Decline request</button>}
        <div className="space-y-2">
          <Field label="Internal note"><textarea className={inputClass} rows={3} maxLength={4000}
            value={internalNote} onChange={event => setInternalNote(event.target.value)} /></Field>
          <button className={secondaryClass} disabled={!internalNote.trim()} onClick={() => void action(async () => {
            const result = await supabase.rpc('add_legal_notice_internal_note', { p_request: request.id, p_body: internalNote });
            if (result.error) throw result.error;
            setInternalNote('');
          }, 'Internal note saved.')}>Save internal note</button>
          {notes.map(note => <p className="whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-slate-800" key={note.id}>{note.body}</p>)}
        </div>
      </fieldset>}
    </section>
  );
}

function NoticeWorkspace({ user, advocate }: { user: User; advocate: boolean }) {
  const [requests, setRequests] = useState<NoticeRequest[]>([]);
  const [selected, setSelected] = useState('');
  const [category, setCategory] = useState<NoticeCategory>('recovery');
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const request = requests.find(item => item.id === selected);

  useEffect(() => {
    let active = true;
    async function load() {
      if (advocate) {
        const access = await supabase.rpc('is_legal_notice_advocate');
        if (!active) return;
        if (access.error || access.data !== true) {
          setError('Access is restricted to authorised advocates.');
          setLoading(false);
          return;
        }
      }
      const query = supabase.from('legal_notice_requests')
        .select('id, status, category, intake, updated_at, client_message, approved_version, dispatch_mode, dispatch_date, dispatch_tracking, dispatch_proof')
        .order('updated_at', { ascending: false });
      const result = await (advocate ? query.neq('status', 'draft') : query.eq('client_id', user.id));
      if (!active) return;
      if (result.error) setError(messageOf(result.error));
      else setRequests(result.data ?? []);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [advocate, refresh, user.id]);

  async function createRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreating(true);
    setError('');
    try {
      const result = await supabase.rpc('create_legal_notice_request', { p_category: category });
      if (result.error) throw result.error;
      setSelected(result.data);
      setRefresh(value => value + 1);
    } catch (failure) {
      setError(messageOf(failure));
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-5">
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      {!advocate && <form onSubmit={createRequest} className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-5">
        <Field label="New request category"><select className={inputClass} value={category} onChange={event => setCategory(event.target.value as NoticeCategory)}>
          {Object.entries(noticeCategories).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select></Field>
        <button className={buttonClass} disabled={creating}>Start request</button>
      </form>}
      {loading && <p role="status">Loading requests…</p>}
      {!loading && !error && !requests.length && <p className="text-slate-700">No requests to show.</p>}
      {!!requests.length && <Field label={advocate ? 'Requests for review' : 'Your requests'}>
        <select className={inputClass} value={selected} onChange={event => setSelected(event.target.value)}>
          <option value="">Choose a request</option>
          {requests.map(item => <option value={item.id} key={item.id}>
            {noticeCategories[item.category]} · {noticeStatuses[item.status]} · {new Date(item.updated_at).toLocaleDateString()} · {item.id.slice(0, 8)}
          </option>)}
        </select>
      </Field>}
      {request && <NoticeDetails key={request.id} request={request} advocate={advocate}
        onUpdate={() => setRefresh(value => value + 1)} />}
    </div>
  );
}

export function LegalNoticeView({ user, advocate = false }: { user: User | null; advocate?: boolean }) {
  return <NoticePage title={advocate ? 'Legal Notice Review' : 'Legal Notice Request'}>
    {!advocate && <p className="mb-5 text-slate-700">Prepare a preliminary draft and submit it to the chambers for review.</p>}
    {user
      ? <NoticeWorkspace key={`${user.id}:${advocate}`} user={user} advocate={advocate} />
      : advocate ? <p className="text-slate-700">Sign in with an authorised advocate account.</p> : <NoticeSignIn />}
  </NoticePage>;
}
