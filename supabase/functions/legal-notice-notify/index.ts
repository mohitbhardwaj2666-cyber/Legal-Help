import { createClient } from 'npm:@supabase/supabase-js@2';

type Job = {
  event_id: string;
  audience: 'advocate' | 'client';
  client_email: string | null;
  lease: string;
};

function sameSecret(expected: string, received: string) {
  const encoder = new TextEncoder();
  const left = encoder.encode(expected);
  const right = encoder.encode(received);
  let mismatch = left.length ^ right.length;
  for (let index = 0; index < left.length; index++) mismatch |= left[index] ^ (right[index] ?? 0);
  return mismatch === 0;
}

Deno.serve(async request => {
  if (request.method !== 'POST') return new Response(null, { status: 405 });

  const workerSecret = Deno.env.get('NOTICE_NOTIFY_SECRET');
  const suppliedSecret = request.headers.get('x-notice-worker-secret');
  if (!workerSecret || !suppliedSecret || !sameSecret(workerSecret, suppliedSecret)) {
    return new Response(null, { status: 401 });
  }

  const projectUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const resendKey = Deno.env.get('RESEND_API_KEY');
  const from = Deno.env.get('NOTIFY_FROM_EMAIL');
  const owner = Deno.env.get('OWNER_EMAIL');
  if (!projectUrl || !serviceKey || !resendKey || !from || !owner) {
    return Response.json({ error: 'Notification worker is not configured' }, { status: 503 });
  }

  const admin = createClient(projectUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const claimed = await admin.rpc('claim_legal_notice_notifications');
  if (claimed.error) return Response.json({ error: 'Could not claim notifications' }, { status: 503 });

  let sent = 0;
  let pending = 0;
  for (const job of (claimed.data ?? []) as Job[]) {
    const to = job.audience === 'advocate' ? owner : job.client_email;
    const text = job.audience === 'advocate'
      ? 'A Legal Notice Request is ready for your attention. Sign in to the chambers website to review it.'
      : 'There is an update to your Legal Notice Request. Sign in to the chambers website to view it.';
    let delivered = false;
    if (to) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          signal: AbortSignal.timeout(8000),
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
            'Idempotency-Key': `legal-notice-${job.event_id}`,
          },
          body: JSON.stringify({ from, to: [to], subject: 'Legal Notice Request update', text }),
        });
        delivered = response.ok;
      } catch {
        delivered = false;
      }
    }
    const finished = await admin.rpc('finish_legal_notice_notification', {
      p_event_id: job.event_id, p_lease: job.lease, p_sent: delivered,
    });
    if (delivered && !finished.error) sent++;
    else pending++;
  }
  return Response.json({ sent, pending });
});
