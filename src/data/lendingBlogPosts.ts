import type { BlogPost } from '../types';

const commercialBankCredit = {
  label: 'RBI Commercial Banks – Credit Facilities Directions, Chapter III',
  url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13156&Mode=0',
};
const nbfcCredit = {
  label: 'RBI NBFC Credit Facilities Directions, Chapter III',
  url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12957&Mode=0',
};
const ombudsman = {
  label: 'RBI Integrated Ombudsman Scheme, 2026 FAQs',
  url: 'https://www.rbi.org.in/Scripts/FAQView.aspx?Id=153',
};
const complaints = {
  label: 'RBI Complaint Management System',
  url: 'https://cms.rbi.org.in/',
};

export const LENDING_BLOG_POSTS: BlogPost[] = [
  {
    id: 'payday-loans-india-borrower-checklist',
    title: 'Payday Loans in India: What to Check Before You Borrow',
    category: 'Digital Lending',
    date: 'December 25, 2026',
    readTime: '3 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'How to identify the lender, compare the actual cost of a short-term loan, and check the terms for repayment and early exit.',
    content: [
      'Apps often use the term payday loan for short-term credit marketed around your next salary date. Start with the name of the lender on the sanction letter or Key Facts Statement (KFS). The app may be run by a lending service provider acting for a bank or a non-banking financial company (NBFC). Check the lender’s own website for the app or service provider it lists. Confirm the lender through independently obtained contact details if the names or payment instructions differ.',
      'Compare four numbers before accepting an offer: the amount that will reach your bank account, the total amount you are expected to repay on time, the due date, and the annual percentage rate (APR) shown in the KFS. APR is an annualised measure of the cost of credit. The amount due and its date tell you how much cash you need to set aside. For illustration, if ₹9,500 reaches your account and ₹10,400 is due in 14 days, the difference is ₹900. That difference is the rupee cost in this example. Use the lender’s disclosed APR to compare offers.',
      'Check what happens if you miss the due date. Read the provisions on late charges, repayment mandates, and credit reporting. Work out whether the amount due leaves enough for essentials and other commitments. If salary is delayed or repayment looks difficult, ask the lender through an official channel for a written statement of the amount due and any available repayment options.',
      'Under RBI’s digital lending directions for commercial banks and NBFCs, covered borrowers must have an initial cooling-off period of at least one day. During that period they can exit by paying the principal and the proportional cost of credit without an exit penalty. The lender may retain a reasonable one-time processing charge if it disclosed that charge up front in the KFS. Ask for the precise cut-off and written closure confirmation.',
      'Keep a copy of the KFS, sanction letter, disbursal record, and repayment instructions. If a message asks you to transfer money to a new or personal account, verify the instruction with the lender before paying. This article provides general information about digital credit in India.',
    ],
    tags: ['Payday Loans', 'Digital Lending', 'Loan Costs', 'RBI'],
    sources: [commercialBankCredit, nbfcCredit, {
      label: 'RBI guidance on the Key Facts Statement and APR',
      url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=0',
    }],
  },
  {
    id: 'bank-nbfc-recovery-agent-harassment',
    title: 'Loan Recovery Harassment by Banks and NBFCs: What to Document',
    category: 'Loan Recovery',
    date: 'December 25, 2026',
    readTime: '3 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'Recognise improper recovery conduct, preserve a usable record, and file a written complaint with the lender and, where eligible, the RBI Ombudsman.',
    content: [
      'A bank or NBFC may pursue an overdue loan through lawful recovery. If an employee or collection agent threatens you, calls repeatedly to pressure you, sends abusive messages, or tries to shame you by contacting relatives or friends, document each incident. The RBI’s recovery rules address such conduct, including intimidation, misleading claims, and intrusions into the privacy of people connected with the borrower. A lender remains responsible for recovery activities it outsources.',
      'The RBI’s August 2022 instructions set an 8 a.m. to 7 p.m. window for calls about overdue loans covered by that circular. Separate directions apply to microfinance loans. The RBI’s August 2026 amendments, effective 1 January 2027, set an 8 a.m. to 7 p.m. window for recovery contacts and visits to borrowers or guarantors under the applicable commercial-bank and NBFC directions. For a specific complaint, identify the lender category, loan type, and dates of the incidents.',
      'Keep a timeline with dates, times, phone numbers, and a factual account of what was said or done. Save call logs, original messages, screenshots, notices, and the relevant loan statement. If someone claims to represent the lender, ask for their name and written authority, then verify it with the lender through a published number or email address. If a third party received messages, note who received what and when.',
      'Complain in writing through the lender’s official grievance channel. Identify the loan, explain the incidents in date order, include the supporting material, and say what you want the lender to investigate or correct. Ask for an acknowledgement or complaint number and keep its replies. A complaint about the way a loan is collected and a dispute over the amount due should be described separately, even when both concern the same account.',
      'If the lender’s reply is unsatisfactory, or the applicable response period passes without a reply, check whether the complaint and lender are covered by the RBI Integrated Ombudsman Scheme, 2026. The RBI FAQ explains the waiting period and filing deadline. An eligible complaint can be filed free through the RBI Complaint Management System. This article provides general legal information.',
    ],
    tags: ['Banks', 'NBFC', 'Recovery Agents', 'Borrower Rights'],
    sources: [
      { label: 'RBI August 2022 circular on recovery agents', url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12378&Mode=0' },
      { label: 'RBI 2026 recovery amendment for commercial banks', url: 'https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=13665' },
      { label: 'RBI 2026 recovery amendment for NBFCs', url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13672' },
      ombudsman,
      complaints,
    ],
  },
  {
    id: 'loan-app-harassment-nbfc-complaint',
    title: 'Loan App Harassment: How to Identify the NBFC and File a Complaint',
    category: 'Digital Lending',
    date: 'December 25, 2026',
    readTime: '3 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'Trace a loan app to the actual lender, document misuse of contacts or payment demands, and choose the appropriate complaint channel.',
    content: [
      'If a loan app sends threatening messages, contacts people in your address book, or demands payment through an unfamiliar account, identify who issued the loan. The app name may belong to a service provider. Compare it with the legal name on your Key Facts Statement, sanction letter, or disbursal record. Use the lender’s own website to verify its relationship with the app and find its official grievance contact.',
      'The RBI’s digital lending rules require covered lenders to restrict data collection to what is needed and obtain explicit consent. Their apps and the apps of their service providers should stay out of your phone’s contacts and call logs. The rules allow limited, one-time access to tools such as the camera when necessary for onboarding or identity verification and with explicit consent. Preserve screenshots of permissions and any messages sent to contacts. Review and revoke permissions you no longer need.',
      'Build a file with the app name, lender name, loan reference, relevant messages, and payment instructions. Include any transaction reference for money already transferred. In a written complaint to the lender, identify the app, explain the conduct and who was affected, and ask for an investigation and written confirmation of the approved payment channel. If the lender used the app as a service provider, the lender remains responsible for resolving the complaint.',
      'For a regulated lender covered by the RBI Integrated Ombudsman Scheme, an eligible unresolved complaint may be escalated through the RBI Complaint Management System. The Ombudsman route depends on lender coverage and the type of complaint. If you cannot identify a legitimate lender and suspect impersonation or financial cyber fraud, contact your bank promptly. You can report financial cyber fraud through India’s National Cyber Crime Reporting Portal or by calling 1930.',
      'Keep the lender complaint reference and the cybercrime report reference if both routes apply. Share evidence through official complaint channels and keep originals for your records. This article provides general information about complaints arising from digital loans in India.',
    ],
    tags: ['Loan App Harassment', 'NBFC', 'Data Privacy', 'RBI Complaints'],
    sources: [commercialBankCredit, nbfcCredit, ombudsman, complaints, {
      label: 'National Cyber Crime Reporting Portal',
      url: 'https://cybercrime.gov.in/',
    }],
  },
];
