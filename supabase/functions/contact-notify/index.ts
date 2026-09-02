import { createClient } from 'npm:@supabase/supabase-js@2';

interface ContactMessage { id: string; name: string; email: string; phone: string | null; message: string; created_at: string; }

async function sendEmail(apiKey: string, from: string, to: string, subject: string, html: string) {
  const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to: [to], subject, html }) });
  if (!response.ok) throw new Error(`Resend email failed (${response.status}): ${await response.text()}`);
}

Deno.serve(async (req: Request) => {
  const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { message_id } = await req.json();
    if (!message_id) return new Response(JSON.stringify({ error: 'message_id is required' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: message, error } = await admin.from('contact_messages').select('id, name, email, phone, message, created_at').eq('id', message_id).single<ContactMessage>();
    if (error || !message) throw new Error(`Could not load message ${message_id}: ${error?.message ?? 'not found'}`);
    const apiKey = Deno.env.get('RESEND_API_KEY'); const from = Deno.env.get('NOTIFY_FROM_EMAIL'); const owner = Deno.env.get('OWNER_EMAIL');
    if (!apiKey || !from || !owner) throw new Error('Missing RESEND_API_KEY, NOTIFY_FROM_EMAIL, or OWNER_EMAIL secret');
    await sendEmail(apiKey, from, owner, `New contact message from ${message.name}`, `<h2>New contact message</h2><p><strong>Name:</strong> ${message.name}</p><p><strong>Email:</strong> ${message.email}</p><p><strong>Phone:</strong> ${message.phone ?? 'Not provided'}</p><p><strong>Message:</strong></p><p>${message.message}</p>`);
    await sendEmail(apiKey, from, message.email, 'We received your message', `<p>Hello ${message.name},</p><p>Your message has been received by Bhardwaj &amp; Singh Associates. The chambers will review it and respond through the contact details you provided.</p><p>This acknowledgement is not legal advice and does not create an advocate–client relationship.</p>`);
    return new Response(JSON.stringify({ ok: true }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('contact-notify error:', error);
    return new Response(JSON.stringify({ ok: false, error: (error as Error).message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
