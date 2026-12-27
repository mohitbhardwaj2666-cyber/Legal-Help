import { saleDeedSample, powerOfAttorneySample } from './legalSamples.ts'

type Field = { label: string; hint: string; kind?: 'textarea' | 'date' | 'number'; optional?: boolean }
type DocumentTool = {
  title: string; price: string; description: string; fields: Field[];
  choices?: string[]; sample?: string; checklist: string[]; guide?: [string, string];
  paymentQr?: boolean
}

const origin = 'https://www.bhardwajandsinghassociates.in'
const toolsPath = '/legal-tools'
const field = (label: string, hint: string, kind?: Field['kind'], optional = false): Field => ({ label, hint, kind, optional })
const documents: Record<string, DocumentTool> = {
  'rent-agreement': {
    title: 'Rent Agreement', price: '₹300',
    description: 'Prepare the landlord, tenant, property and tenancy details for a residential rent agreement.',
    fields: [
      field('Landlord name', 'Full name of the landlord'), field('Tenant name', 'Full name of the tenant'),
      field('Rental property address', 'Full address, including State or Union Territory', 'textarea'),
      field('Monthly rent (₹)', '', 'number'), field('Security deposit (₹)', '', 'number', true),
      field('Tenancy start date', '', 'date'), field('Term in months', '', 'number'),
      field('Other agreed terms', 'Notice period, utilities, maintenance or other points', 'textarea', true),
    ],
    checklist: ['Have the parties’ names and the complete property address ready.', 'Confirm rent, deposit, start date, term, maintenance, utilities and exit arrangements with the other party.'],
  },
  affidavit: {
    title: 'Affidavit', price: '₹100',
    paymentQr: true,
    description: 'Organise the facts and supporting records for a sworn declaration.',
    choices: ['General affidavit', 'Name change', 'Income declaration', 'Address proof', 'One and the same person', 'Date of birth'],
    fields: [
      field('Deponent name', 'Full name of the person making the declaration'),
      field('City and State', 'Place where the affidavit will be used'),
      field('Purpose or receiving authority', 'For example, the office requesting the affidavit'),
      field('Facts to declare', 'Describe the facts you can personally confirm', 'textarea'),
    ],
    checklist: ['Check the exact spellings, dates and document details you want to declare.', 'Ask the receiving authority whether it requires specific wording, supporting records or attestation.'],
  },
  'consumer-complaint': {
    title: 'Consumer Complaint', price: '₹7,000',
    description: 'Organise a complaint about goods or services, with a timeline, evidence and the remedy sought.',
    choices: ['E-commerce', 'Banking or lending', 'Insurance', 'Real estate', 'Telecom', 'Healthcare', 'Other goods or services'],
    fields: [
      field('Complainant name', 'Full name'), field('Opposite party', 'Name of the seller or service provider'),
      field('Purchase or service date', '', 'date', true), field('Amount paid (₹)', '', 'number', true),
      field('City and State', 'Where you live or where the issue arose'),
      field('What happened', 'Explain the transaction and relevant dates', 'textarea'),
      field('Prior complaint or response', 'Summarise any earlier complaint or reply', 'textarea', true),
      field('Relief sought', 'For example, a refund, replacement or repair', 'textarea'),
    ],
    checklist: ['Keep invoices, receipts, correspondence and prior complaint references.', 'Ask the chambers to review the appropriate forum, any filing fee, and the applicable time limit before filing.'],
    guide: ['Consumer Protection Act, 2019', 'https://www.indiacode.nic.in/indiacode/handle/123456789/15256'],
  },
  'sale-deed': {
    title: 'Sale Deed', price: '₹850',
    description: 'Prepare the parties, property schedule, ownership history and consideration for a deed of absolute sale.',
    sample: saleDeedSample,
    fields: [
      field('Seller name', 'Full name'), field('Purchaser name', 'Full name'),
      field('Property location', 'Village or city, district and State'),
      field('Total consideration (₹)', '', 'number'),
      field('Property schedule', 'Plot, survey or khasra number, area and boundaries', 'textarea'),
      field('Title and possession details', 'Source of title, known encumbrances and proposed possession date', 'textarea', true),
      field('Payment and registration arrangements', 'Summarise the proposed payment mode and registration arrangements', 'textarea', true),
    ],
    checklist: ['Compare the property schedule against the existing title documents.', 'Confirm the payment record, possession arrangements and any encumbrances before signing.'],
    guide: ['Transfer of Property Act, 1882', 'https://www.indiacode.nic.in/bitstream/123456789/14037/1/transfer_of_property_act8_%281%29.pdf#page=20'],
  },
  'power-of-attorney': {
    title: 'Power of Attorney', price: '₹850',
    description: 'Specify the principal, appointed attorney, permitted actions and any limits on authority.',
    sample: powerOfAttorneySample,
    choices: ['Specific acts', 'General authority for review'],
    fields: [
      field('Principal name', 'Person granting authority'), field('Attorney name', 'Person who will act on the principal’s behalf'),
      field('Place of execution', 'City and State'),
      field('Permitted acts', 'List each action you intend to authorise', 'textarea'),
      field('Property or matter details', 'Identify the property or transaction if applicable', 'textarea', true),
      field('Limits and duration', 'List exclusions, end date or conditions', 'textarea', true),
    ],
    checklist: ['Describe each power separately so the intended authority can be reviewed.', 'Check whether the receiving authority requires a specific format or authentication.'],
  },
}

const otherTools = [
  { title: 'Legal Notice', price: '₹1,000', url: '/legal-notice', description: 'Request a bank, arbitration, cheque dishonour or other legal notice.' },
  { title: 'Cheque Bounce Timeline', price: 'Free estimate', url: toolsPath + '/cheque-bounce', description: 'Estimate the notice and payment windows under Section 138.' },
]

export const legalToolPages = ['index', ...Object.keys(documents), 'cheque-bounce']
export const toolsDisclaimer = '<strong>This is not legal advice.</strong> The free form organises the details you enter or gives an estimate for general information. Your inputs and results have not been reviewed by an advocate. Using it does not create an advocate–client relationship with Bhardwaj &amp; Singh Associates. Laws, stamp duty and registration rules vary by State. Have an advocate review the document before you sign, send or file it. See our <a class="underline" href="/terms">Terms</a>.'
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character] ?? character
))
const labelClass = 'block space-y-1 text-sm font-semibold text-slate-800'
const controlClass = 'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base font-normal'
const actionClass = 'inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800'
const panelClass = 'rounded-2xl border border-slate-200 bg-white p-5 sm:p-7'

function renderField(definition: Field, index: number) {
  const id = 'tool-field-' + index
  const props = `id="${id}" class="${controlClass}" ${definition.optional ? '' : 'required'} data-label="${escapeHtml(definition.label)}"`
  const hint = definition.hint ? `placeholder="${escapeHtml(definition.hint)}"` : ''
  const input = definition.kind === 'textarea'
    ? `<textarea ${props} ${hint} rows="3" maxlength="3000"></textarea>`
    : `<input ${props} ${hint} type="${definition.kind ?? 'text'}" ${definition.kind === 'number' ? 'min="0" max="9999999999" step="any"' : definition.kind === 'date' ? '' : 'maxlength="200"'} />`
  return `<label for="${id}" class="${labelClass}${definition.kind === 'textarea' ? ' sm:col-span-2' : ''}">${escapeHtml(definition.label)}${definition.optional ? ' <span class="font-normal text-slate-600">(optional)</span>' : ''}${input}</label>`
}

export function renderChambersPaymentQr(fee: string) {
  const amount = escapeHtml(fee)
  return `
    <figure class="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4" aria-labelledby="upi-payment-caption">
      <div class="w-full max-w-56 rounded-lg border border-slate-200 bg-white p-4">
        <div class="relative aspect-square overflow-hidden">
          <img src="/affidavit-payment-qr.png" alt="UPI payment QR code for Mohit Bhardwaj" width="695" height="1280" class="absolute -left-[48.58%] -top-[180.4%] h-auto w-[197.44%] max-w-none" />
        </div>
      </div>
      <figcaption id="upi-payment-caption" class="min-w-0 flex-1 basis-48 space-y-2 text-sm text-slate-700">
        <p class="text-base font-semibold text-slate-950">Scan to pay ${amount}</p>
        <p>Open your UPI app, scan the QR code and enter ${amount}.</p>
        <p><strong>Payee</strong> Mohit Bhardwaj<br /><strong>UPI ID</strong> <span class="break-all">8527200481@yescred</span></p>
        <p>After paying, share your UPI transaction reference with the chambers for manual confirmation.</p>
      </figcaption>
    </figure>`
}

function documentPage(tool: DocumentTool) {
  const choices = tool.choices
    ? `<fieldset class="sm:col-span-2 grid gap-2 sm:grid-cols-2"><legend class="mb-2 text-sm font-semibold text-slate-800">Choose a type</legend>${tool.choices.map((choice, index) => `<label class="flex gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm has-checked:border-amber-500 has-checked:bg-amber-50"><input type="radio" name="document-type" data-label="Type" value="${escapeHtml(choice)}" ${index === 0 ? 'checked' : ''} />${escapeHtml(choice)}</label>`).join('')}</fieldset>`
    : ''
  const feeQuestion = encodeURIComponent(`Hello, please share the payment instructions for the ${tool.price} ${tool.title} preparation fee.`)
  return `<div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
    <div class="${panelClass}">
      <h2 class="mb-2 text-2xl font-semibold">Prepare your request</h2>
      <p class="mb-5 text-sm text-slate-700">Your details stay in this tab unless you copy and share them. Leave out PAN, Aadhaar and full bank account numbers.</p>
      <form id="document-intake" class="grid gap-4 sm:grid-cols-2" hidden autocomplete="off" data-service="${escapeHtml(tool.title)}">
        ${choices}${tool.fields.map(renderField).join('')}
        <label class="flex items-start gap-2 rounded-lg bg-amber-50 p-4 text-sm text-slate-900 sm:col-span-2"><input class="mt-1" type="checkbox" required /> I understand the chambers’ ${tool.price} preparation fee is required before work begins.</label>
        <div class="sm:col-span-2"><button class="${actionClass}" type="submit">Review request and payment instructions</button></div>
      </form>
      <noscript><p class="text-sm">Enable JavaScript to use the form, or call <a href="tel:+918527200481" class="underline">8527200481</a>.</p></noscript>
      <section id="document-review" hidden aria-labelledby="review-heading" class="mt-6 space-y-3 border-t border-slate-200 pt-5">
        <h3 id="review-heading" tabindex="-1" class="text-xl font-semibold">Confirm payment with the chambers</h3>
        <p class="text-sm text-slate-700">The chambers will confirm the ${tool.price} fee before preparing the document. Share the intake details only when you choose.</p>
        ${tool.paymentQr ? renderChambersPaymentQr(tool.price) : ''}
        <div class="flex flex-wrap gap-3">
          <a href="tel:+918527200481" class="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold">Call 8527200481</a>
          <a href="https://wa.me/918527200481?text=${feeQuestion}" target="_blank" rel="noopener noreferrer" class="${actionClass}">WhatsApp the chambers</a>
        </div>
        <details class="rounded-lg border border-slate-200 p-3">
          <summary class="cursor-pointer text-sm font-semibold">Review your intake details</summary>
          <pre id="document-summary" class="my-3 whitespace-pre-wrap break-words font-sans text-sm"></pre>
          <button id="document-copy" type="button" class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold">Copy intake details</button>
          <p id="document-status" role="status" class="mt-2 text-sm"></p>
        </details>
      </section>
    </div>
    <aside class="${panelClass}">
      <p class="text-sm font-semibold text-slate-600">Chambers preparation fee</p><p class="mt-1 text-3xl font-semibold">${tool.price}</p>
      <p class="mt-2 text-sm text-slate-700">Ask about any separate government, filing, stamping, registration or attestation charges that apply to your matter.</p>
      <h2 class="mt-5 border-t border-slate-200 pt-4 text-xl font-semibold">Before you start</h2>
      <ul class="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-700">${tool.checklist.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      ${tool.guide ? `<a href="${tool.guide[1]}" class="mt-4 inline-block text-sm font-medium underline">${escapeHtml(tool.guide[0])}</a>` : ''}
    </aside>
  </div>
  ${tool.sample ? `<details class="${panelClass} mt-6"><summary class="cursor-pointer font-semibold">View the blank sample format</summary><p class="mt-3 text-sm text-slate-700">The sample is for review. Its statements and clauses must be checked against the facts before use.</p><pre class="mt-4 whitespace-pre-wrap break-words font-serif text-sm leading-relaxed">${escapeHtml(tool.sample)}</pre></details>` : ''}`
}

const allCards = [
  ...Object.entries(documents).map(([slug, tool]) => ({ ...tool, url: `${toolsPath}/${slug}` })),
  ...otherTools,
]

function catalog() {
  return `<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${allCards.map(card => `
    <a href="${card.url}" class="group flex min-h-44 flex-col rounded-2xl border border-slate-200 border-t-4 border-t-amber-400 bg-white p-5 shadow-sm hover:border-amber-500 focus-visible:outline-2 focus-visible:outline-amber-700">
      <div class="flex flex-wrap items-start justify-between gap-2"><h2 class="text-2xl font-semibold">${card.title}</h2><span class="rounded-md bg-slate-100 px-2 py-1 text-sm font-semibold text-slate-900">${card.price}</span></div>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-700">${card.description}</p>
      <span class="mt-4 text-sm font-semibold text-amber-900 group-hover:underline">Open ${card.title} <span aria-hidden="true">→</span></span>
    </a>`).join('')}</div>`
}

function chequePage() {
  return `<div class="${panelClass} max-w-3xl">
    <h2 class="mb-2 text-2xl font-semibold">Estimate your timeline</h2>
    <p class="mb-5 text-sm text-slate-700">Start with the day your bank told you that the cheque was returned unpaid. This may be different from the date printed on the return memo.</p>
    <form id="cheque-timeline" class="grid gap-4 sm:grid-cols-2" hidden>
      <label class="${labelClass} min-w-0">Date the bank informed you<input id="bank-information-date" class="${controlClass} min-w-0" type="date" required /></label>
      <label class="${labelClass} min-w-0">Date the drawer received the notice (optional)<input id="notice-received-date" class="${controlClass} min-w-0" type="date" aria-describedby="notice-received-date-help" /><span id="notice-received-date-help" class="mt-1 block text-xs font-normal text-slate-600">Enter the delivery date if you know it. Leave blank to estimate only the notice deadline.</span></label>
      <div class="sm:col-span-2"><button class="${actionClass}" type="submit">Estimate timeline</button></div>
    </form>
    <noscript><p class="text-sm">Enable JavaScript to estimate the dates.</p></noscript>
    <div id="cheque-timeline-result" aria-live="polite" class="mt-4 space-y-2 text-sm text-slate-800"></div>
    <div class="mt-5 border-t border-slate-200 pt-4 text-sm text-slate-700">
      <details class="mb-4">
        <summary class="cursor-pointer font-semibold text-slate-900">See a worked example</summary>
        <p class="mt-2 leading-6">If the bank informed you on 1 June, the 30-day notice estimate is 1 July. If the drawer received the notice on 8 June, the 15-day payment window in this example ends on 23 June.</p>
      </details>
      <p>Section 142 ordinarily uses one calendar month from when the cause of action arises to file a complaint. Check service, court holidays and any exception with an advocate before relying on any date.</p>
      <div class="mt-3 flex flex-wrap gap-x-5 gap-y-2"><a class="underline" href="https://www.indiacode.nic.in/bitstream/123456789/15327/1/negotiable_instruments_act%2C_1881.pdf#page=28">Negotiable Instruments Act, Sections 138 and 142</a><a class="underline" href="/guides/cheque-bounce-notice-checklist">Cheque bounce notice checklist</a></div>
    </div>
  </div>`
}

export function renderLegalToolPage(slug: string) {
  const tool = documents[slug]
  const isCatalog = slug === 'index'
  const isCheque = slug === 'cheque-bounce'
  if (!tool && !isCatalog && !isCheque) throw new Error('Unknown legal tools page: ' + slug)
  const title = tool?.title ?? (isCheque ? 'Cheque Bounce Timeline Calculator' : 'Legal Documents & Tools')
  const description = tool?.description ?? (isCheque
    ? 'Estimate cheque dishonour notice and payment dates using the bank information and notice receipt dates.'
    : 'Rent agreements, affidavits, consumer complaints, sale deeds, powers of attorney, legal notices and a cheque bounce timeline tool.')
  const url = origin + toolsPath + (isCatalog ? '' : '/' + slug)
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | Bhardwaj &amp; Singh Associates</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(title)} | Bhardwaj &amp; Singh Associates" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${url}" />
  <link rel="stylesheet" href="/src/index.css" />
</head>
<body class="bg-slate-50 text-slate-950 antialiased">
  <header class="border-b border-slate-200 bg-white"><nav class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4" aria-label="Main navigation">
    <a href="/" class="font-display text-lg font-semibold">Bhardwaj &amp; Singh Associates</a>
    <div class="flex flex-wrap gap-4 text-sm font-semibold"><a href="/" class="hover:underline">Home</a><a href="${toolsPath}" class="hover:underline">Legal tools</a><a href="/legal-notice" class="hover:underline">Legal notice</a><a href="/contact" class="hover:underline">Contact</a></div>
  </nav></header>
  <main>
    <section class="border-b-4 border-amber-400 bg-slate-950 text-white"><div class="mx-auto max-w-6xl px-5 py-10 sm:py-13">
      ${isCatalog ? '' : `<a href="${toolsPath}" class="mb-4 inline-block text-sm font-semibold text-amber-300 hover:underline">All legal documents and tools</a>`}
      <h1 class="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">${escapeHtml(title)}</h1>
      <p class="mt-3 max-w-2xl text-base text-slate-300">${escapeHtml(description)}</p>
    </div></section>
    <div class="mx-auto max-w-6xl px-5 py-8">
      ${tool ? documentPage(tool) : isCheque ? chequePage() : catalog()}
      <aside class="mt-7 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700" aria-label="Legal information disclaimer">${toolsDisclaimer}</aside>
    </div>
  </main>
  <footer class="border-t border-slate-200 bg-white"><div class="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-sm text-slate-700"><span>Bhardwaj &amp; Singh Associates</span><a href="/privacy" class="underline">Privacy Policy</a></div></footer>
  ${isCatalog ? '' : '<script type="module" src="/src/legalTools.ts"></script>'}
</body>
</html>`
}
