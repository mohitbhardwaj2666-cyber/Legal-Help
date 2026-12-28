export const DEDICATED_PRACTICES = {
  'digital-lending-nbfc': {
    title: 'Digital Lending, NBFC & Recovery Disputes',
    intro: 'Information on legal issues arising from digital lending, loan servicing, recovery communications, and regulated lending relationships.',
    laws: ['RBI Digital Lending Directions, 2025', 'Reserve Bank of India directions applicable to regulated entities and lending service providers', 'Payment and Settlement Systems Act, 2007', 'Section 138, Negotiable Instruments Act, 1881'],
    covers: ['Recovery calls, notices, and alleged harassment', 'Disclosure of loan terms, Key Fact Statements, and digital consent records', 'Loan-app, lending-service-provider, and NBFC documentation', 'Electronic mandates, payment records, and disputed debits', 'Complaints and representations concerning regulated lending conduct'],
    locations: 'Ghaziabad, Noida, Delhi, Faridabad, and Delhi NCR',
  },
  'consumer-protection': {
    title: 'Consumer Protection & Service Deficiency',
    intro: 'Information on consumer disputes involving goods, services, banking, insurance, healthcare, e-commerce, and financial products.',
    laws: ['Consumer Protection Act, 2019', 'Consumer Protection (E-Commerce) Rules, 2020', 'Insurance and banking complaint procedures, where applicable'],
    covers: ['Deficiency in service and unfair trade practices', 'Banking, insurance, fintech, and e-commerce complaints', 'Medical-negligence documentation and consumer proceedings', 'Pre-litigation notices, limitation, evidence, and reliefs', 'Proceedings before District, State, and National Consumer Commissions'],
    locations: 'District and State consumer commissions in Delhi NCR and Uttar Pradesh',
  },
  arbitration: {
    title: 'Arbitration & Commercial Dispute Resolution',
    intro: 'Information on arbitration agreements, interim measures, appointment of arbitrators, evidence, awards, and related court proceedings.',
    laws: ['Arbitration and Conciliation Act, 1996', 'Commercial Courts Act, 2015', 'Section 9, Section 11, Section 34, and Section 36 procedures'],
    covers: ['Review of arbitration clauses and dispute-resolution steps', 'Section 9 interim measures and protection of assets or evidence', 'Section 11 appointment applications and tribunal constitution', 'Arbitral pleadings, documents, witness evidence, and hearings', 'Applications concerning setting aside or enforcement of awards'],
    locations: 'Delhi High Court, district courts, and designated commercial courts',
  },
  'employment-service-law': {
    title: 'Employment & Service Law',
    intro: 'Information on employment documentation and service-law disputes involving public-sector, government, PSU, education, and private employment relationships.',
    laws: ['Administrative Tribunals Act, 1985', 'Applicable Central and State service rules', 'Employment contracts, disciplinary procedures, and labour legislation as applicable'],
    covers: ['Appointment, termination, suspension, and disciplinary proceedings', 'Promotion, seniority, transfer, pension, and service benefits', 'Employment contracts, confidentiality, and intellectual-property terms', 'Departmental representations and statutory remedies', 'Proceedings before CAT, High Courts, and other competent forums'],
    locations: 'Central Administrative Tribunal, Delhi High Court, and competent courts or tribunals',
  },
} as const;

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string[];
  sections?: { heading: string; paragraphs?: string[]; checklist?: string[] }[];
  disclaimer?: string;
  tags: string[];
  sources?: { label: string; href: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'does-your-rwa-or-aoa-need-an-advocate',
    title: 'Does Your RWA or AOA Need an Advocate? What UP Societies Should Know',
    category: 'Housing Societies',
    date: 'December 28, 2026',
    readTime: '3 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'What Uttar Pradesh housing societies should know about appointing an advocate, POSH obligations, maintenance dues, bye-law amendments and service contracts.',
    tags: ['Housing Societies', 'RWA', 'AOA', 'Uttar Pradesh'],
    content: [
      'No. The Uttar Pradesh Apartment Act, 2010 does not itself require a Residents’ Welfare Association (RWA) or an Association of Apartment Owners (AOA) to appoint an advocate or keep one on retainer. Check the state’s Model Bye-Laws and your association’s adopted bye-laws separately. Whether an advocate’s involvement is useful depends on the matter and, for formal proceedings, the rules of the authority or court hearing it.',
    ],
    sections: [
      {
        heading: 'POSH obligations',
        paragraphs: [
          'Under the law on prevention of sexual harassment at work, commonly called POSH, an employer with 10 or more workers must set up an Internal Committee that includes an external member. That member may come from an organisation or association committed to the cause of women or may be someone familiar with issues relating to sexual harassment. The external member does not have to be a lawyer.',
          'Whether this requirement applies to a particular housing society depends on its staffing arrangements. Start by listing the people who work for the society, including security and housekeeping staff, and checking how they are engaged. Where an agency supplies workers, review the staffing agreement and how the arrangement operates in practice before deciding whether the society must set up a committee.',
        ],
      },
      {
        heading: 'Recovery and disputes',
        paragraphs: [
          'For unpaid maintenance charges, start with the association’s records. Check the basis for the charge, the period it covers, any payments already credited and the notices sent to the owner. Those records help office bearers explain the balance and identify whether the disagreement concerns the amount, the charge itself or a payment that has yet to be recorded.',
          'An authorised office bearer may be able to represent the association before an authority, subject to that authority’s rules. Before a filing or hearing, check who can sign documents and who can appear for the association. An advocate can help assess a contested claim, prepare the association’s response or represent it in court where the applicable rules permit.',
        ],
      },
      {
        heading: 'Bye-law amendments',
        paragraphs: [
          'The UP Apartment Act requires the Competent Authority’s prior approval for departures from the Model Bye-Laws. Under the Model Bye-Laws, an amendment must be considered at a properly convened meeting called for that purpose. It takes effect only with approval from owners representing at least two-thirds of all units in the building and prior approval from the Competent Authority.',
          'Keep the proposed wording, meeting notice, minutes and voting record together. The voting record should show how many units the owners who approved the amendment represent.',
        ],
      },
      {
        heading: 'Service contracts',
        paragraphs: [
          'Contracts for security, housekeeping, lift maintenance and facility management can be drafted without an advocate. Clear terms help the association and the contractor understand what the agreed price covers and who is responsible when a service falls short.',
          'For lift maintenance, for example, the contract can spell out which parts are covered, how quickly the contractor must respond to a breakdown and who pays for work outside the agreed scope. Check how the contract can be renewed or ended and what happens to any outstanding work when it ends.',
        ],
      },
      {
        heading: 'Compliance checklist',
        checklist: [
          'Keep the association’s adopted bye-laws and amendment approvals accessible.',
          'Review staffing arrangements to determine whether an Internal Committee is required.',
          'Reconcile outstanding dues before taking recovery action.',
          'Check the forum’s rules on who can represent the association.',
          'Record the unit count supporting any bye-law amendment and obtain prior approval.',
          'Check the scope, payment terms and termination provisions before signing service contracts.',
        ],
      },
    ],
    disclaimer: 'This article is general information, not legal advice.',
  },
  {
    id: 'payday-loans-digital-lending-india',
    title: 'Payday Loans in India: What to Check Before Borrowing',
    category: 'Digital Lending',
    date: 'December 27, 2026',
    readTime: '3 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'Taking a payday loan or salary advance through an app? Check who lends the money, what the loan will cost, and where to complain if a charge or repayment is disputed.',
    tags: ['Payday Loans', 'Loan Apps', 'Digital Lending'],
    content: [
      'A payday loan is a short-term loan typically marketed as repayable around your next payday. If you borrow through an app, the company that runs the app may be different from the bank or non-banking financial company (NBFC) that extends the loan. Check the lender’s legal name in the offer and agreement, and check the lender’s own website to confirm its connection to the app.',
      'Review the Key Facts Statement (KFS) before agreeing to a regulated digital loan. Compare the annual percentage rate (APR), the amount you receive, the repayment schedule and the charges that could apply if you repay late. A small loan can still be expensive when a processing charge is high relative to the amount borrowed.',
      'Check the lender’s cooling-off period. The RBI’s Digital Lending Directions provide an option to exit a regulated digital loan during that period by paying the principal and the proportionate APR. The lender may retain a reasonable one-time processing fee if it disclosed the fee upfront in the KFS.',
      'If you dispute a charge or debit, save the KFS, agreement, disbursement and repayment records, and the relevant screenshots. Write to the regulated lender’s grievance officer with the dates, amounts and correction you are requesting. If the lender rejects the complaint, you are dissatisfied with its answer or you receive no reply within 30 days of the lender receiving your complaint, check whether it is eligible for the RBI Complaint Management System.',
    ],
    sources: [
      { label: 'RBI Digital Lending Directions, 2025', href: 'https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12848' },
      { label: 'RBI Complaint Management System', href: 'https://cms.rbi.org.in/' },
    ],
  },
  {
    id: 'bank-nbfc-loan-recovery-harassment',
    title: 'Bank and NBFC Loan Recovery Harassment: What to Record and Where to Complain',
    category: 'Banking & NBFC',
    date: 'December 27, 2026',
    readTime: '3 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'Learn what the RBI says about bank and NBFC recovery calls, what evidence to keep, and how to raise a complaint with the lender.',
    tags: ['Recovery Agents', 'NBFC Complaints', 'Bank Harassment'],
    content: [
      'If you receive repeated loan recovery calls, threats or messages about an overdue loan, first identify the lender and confirm that the caller is authorised. Use the lender’s official contact details. Ask for an account statement and written confirmation of the agent’s identity so you can check who is contacting you and what amount is being claimed.',
      'Under the RBI’s August 2022 circular, covered lenders are responsible for their recovery agents. The circular prohibits conduct such as intimidation, public humiliation, threats and persistent calls. It also prohibits covered recovery calls before 8 a.m. or after 7 p.m. Microfinance loans covered by the RBI’s separate microfinance framework are excluded from that circular.',
      'Keep a dated log of calls and visits. Save messages, screenshots, notices and any records supporting your account of what happened. If an agent contacted a family member or employer, note who was contacted and what the agent said. Keep copies of any payments and statements so you can distinguish a dispute about the balance from a complaint about recovery conduct.',
      'Send a written complaint to the lender’s grievance team. Identify the account using the lender’s official channel, describe the incidents and say what you want the lender to do. Ask for a complaint reference and a written response. If the complaint remains unresolved, check the eligibility and timing requirements on the RBI Complaint Management System before escalating.',
    ],
    sources: [
      { label: 'RBI circular on regulated entities employing recovery agents', href: 'https://www.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12378' },
      { label: 'RBI Complaint Management System', href: 'https://cms.rbi.org.in/' },
    ],
  },
  {
    id: 'cheque-bounce-138-legal-guide',
    title: 'Cheque Bounce Under Section 138 NI Act: Essential Timelines, Legal Notice & 20% Interim Relief',
    category: 'Cheque Bounce & Recovery',
    date: 'May 18, 2026',
    readTime: '6 min read',
    author: 'Advocate Mohit Bhardwaj',
    excerpt: 'Dishonour of a cheque is both a civil liability and a criminal offense in India. Understanding the strict 30-day statutory notice rule, jurisdiction, and the game-changing Section 143A interim compensation provision is vital for recovery.',
    content: [
      'In commercial and personal transactions across India, a bounced cheque creates immense financial anxiety. Under Section 138 of the Negotiable Instruments Act, 1881, the dishonour of a cheque for insufficiency of funds is recognized as a criminal offense punishable by up to two years imprisonment, twice the cheque amount as fine, or both.',
      '1. The Mandatory Statutory Timelines: The law enforces strict time limits. Upon receiving the Bank Return Memo indicating dishonour, the payee MUST issue a formal Legal Demand Notice within exactly 30 days. The notice gives the drawer 15 days from receipt to pay the amount. If they fail to pay within those 15 days, a criminal complaint must be filed before the competent Magistrate within the next 30 days.',
      '2. Where to File the Case: Following statutory amendments to Section 142(2), the complaint must be filed in the court within whose territorial jurisdiction the branch of the bank where the payee maintains the account is situated (if presented through an account).',
      '3. Claiming  Interim Compensation (Section 143A): In 2018, Section 143A was introduced to prevent accused persons from adopting delay tactics in trials. The Magistrate is empowered to order the drawer to deposit up to 20% of the cheque amount as interim compensation to the complainant pending trial. This provision drastically speeds up settlement dialogues.',
      'A demand notice generally records statutory dates, transaction documents, the return memo, and proof of service required for proceedings under Section 138.'
    ],
    tags: ['Cheque Bounce', 'Section 138', 'Section 143A', 'Debt Recovery', 'Delhi Courts']
  },
  {
    id: 'insurance-claim-rejection-and-remedies',
    title: 'Insurance Claim Rejection: Documents, Review and Available Remedies',
    category: 'Insurance Claims',
    date: 'June 02, 2026',
    readTime: '6 min read',
    author: 'Bhardwaj & Singh Associates',
    excerpt: 'A general guide to reviewing an insurance claim rejection, preserving documents, and understanding insurer grievance, Ombudsman, and consumer-protection routes.',
    content: [
      'An insurance claim is assessed against the policy wording, the proposal and disclosure record, the premium and coverage period, and the facts of the reported loss. A rejection letter should be read with the schedule, endorsements, exclusions, warranties, and any surveyor or assessor report rather than in isolation.',
      'The first step is to preserve a complete claim file. This normally includes the policy and renewal records, claim form, claim reference, notice of loss, photographs, invoices, medical or repair records, police documents where relevant, surveyor correspondence, and every communication with the insurer. Dates of notice, inspection, document requests, and decisions should be recorded in a short chronology.',
      'A repudiation or reduced settlement should identify the precise policy condition relied upon and explain how it applies to the facts. Questions may arise about delayed notification, non-disclosure, a policy exclusion, a breach of warranty, causation, valuation, or the adequacy of the survey. The policyholder should compare the stated reason with the actual wording and the documents supplied during underwriting and claim assessment.',
      'A policyholder may first use the insurer\'s internal grievance process and retain the acknowledgement and final response. Depending on eligibility, the Insurance Ombudsman framework may provide another route. A consumer complaint may also be available for deficiency in service, subject to jurisdiction, limitation, pecuniary limits, and the facts of the policy and loss.',
      'The appropriate remedy can differ between health, life, motor, property, and commercial insurance. Limitation periods, forum rules, contractual arbitration clauses, and parallel proceedings should be checked before filing. This article is general legal information only and is not a determination of any particular claim.'
    ],
    tags: ['Insurance Claims', 'Claim Rejection', 'IRDAI', 'Insurance Ombudsman', 'Consumer Protection']
  },
  {
    id: 'high-court-appeals-and-writs',
    title: 'Filing Appeals and Writ Petitions in Delhi High Court: Strategic Considerations',
    category: 'High Court & Constitutional Law',
    date: 'May 12, 2026',
    readTime: '7 min read',
    author: 'Advocate Mohit Bhardwaj',
    excerpt: 'Navigating appellate remedy before the High Court requires demonstrating jurisdictional error, substantial questions of law, or fundamental rights violations under Article 226/227.',
    content: [
      'An appeal is not a routine re-hearing of a case; it is a creature of statute requiring strict compliance with procedural codes and demonstration of clear legal error in the trial court judgment. When moving the Delhi High Court, litigators must carefully distinguish between statutory appeals and extraordinary writ jurisdictions.',
      'Regular First Appeals (RFA) under Section 96 CPC challenge trial court civil decrees on both facts and law, whereas Second Appeals under Section 100 CPC are maintainable strictly on a "Substantial Question of Law". Certified copies of the decree and judgment along with proof of court fee must be filed within the statutory limitation period (usually 90 days).',
      'Writ Petitions under Article 226 of the Constitution provide extraordinary remedy against arbitrary state action, administrative inaction, or violation of fundamental rights. Writs of Mandamus (compelling public duty) or Certiorari (quashing unlawful tribunal/administrative orders) require clean hands and prompt filing without laches or unexplained delay.',
      'In criminal jurisprudence, petitions under Section 482 CrPC (now Section 528 BNSS) empower the High Court to prevent abuse of the process of any court. Where allegations in an FIR do not prima facie constitute an offense, the High Court will intervene to quash frivolous proceedings.'
    ],
    tags: ['High Court Appeal', 'Delhi High Court', 'Article 226', 'Writ Petition', 'Section 482 CrPC']
  },
  {
    id: 'contract-drafting-commercial-safety',
    title: 'Essential Safeguards in Commercial Contracts: Vetting, Indemnities & Dispute Clauses',
    category: 'Contract Vetting & Corporate',
    date: 'May 05, 2026',
    readTime: '6 min read',
    author: 'Advocate Mohit Bhardwaj',
    excerpt: 'Generic templates are a company\'s greatest legal hazard. Learn how tailored limitation of liability, intellectual property protections, and arbitration seats protect enterprise value.',
    content: [
      'In today\u2019s fast-paced commercial environment, small and medium enterprises often sign master vendor contracts and agreements using downloaded internet templates or counterparty standard drafts. This practice frequently embeds catastrophic legal exposure.',
      '1. Limitation of Liability & Consequential Damages: A well-crafted contract must strictly cap total aggregate liability (e.g., to the fees received in the preceding 12 months) and expressly exclude indirect, incidental, punitive, or consequential damages.',
      '2. Precision in Indemnity Clauses: Indemnities must be narrowly confined to third-party claims arising directly from gross negligence, willful misconduct, or proven infringement of intellectual property, rather than broad "any breach" covenants.',
      '3. Multi-tier Dispute Resolution & Governing Law: Avoid vague dispute clauses. Structure a clear 3-step escalation: executive negotiation (15 days), followed by institutional mediation, and finally binding arbitration under the Arbitration and Conciliation Act with a designated seat such as New Delhi.',
      'Our chambers assists founders, corporate executives, and procurement managers in clause-by-clause contract vetting and redlining to secure fair commercial terms before signature.'
    ],
    tags: ['Contract Vetting', 'Commercial Drafting', 'Indemnity', 'Arbitration', 'Corporate Law']
  },
  {
    id: 'rera-homebuyer-remedies',
    title: 'Homebuyer Rights Under RERA: Delay Compensation, Refunds & Execution of Orders',
    category: 'RERA & Real Estate',
    date: 'April 28, 2026',
    readTime: '5 min read',
    author: 'Advocate Mohit Bhardwaj',
    excerpt: 'When developers fail to deliver apartments on time, RERA provides strong statutory remedies under Section 18 including full refund with interest or monthly delay compensation.',
    content: [
      'The Real Estate (Regulation and Development) Act, 2016 (RERA) fundamentally shifted the power dynamic between builders and allottees. Under Section 18 of RERA, if a promoter fails to complete or give possession of an apartment in accordance with the terms of the agreement for sale, the allottee has two distinct legal choices:',
      'Choice 1: Withdrawal from Project & Full Refund: The buyer is entitled to receive the return of the entire amount paid along with interest at the prescribed rate (MCLR + 2%) from the date of payment till realization, along with compensation for deficiency.',
      'Choice 2: Continuation with Monthly Interest: If the buyer wishes to retain the flat, the developer must pay monthly interest for every month of delay until the actual handover of possession with an Occupancy Certificate.',
      'Execution of RERA Orders: An order is only as valuable as its enforcement. When builders fail to comply with RERA directions within 45 days, our firm files execution proceedings under Section 40, leading to Recovery Certificates (RC) issued to the District Magistrate for revenue recovery through account attachments or property auction.'
    ],
    tags: ['RERA', 'RERA Law', 'Builder Buyer Dispute', 'Delayed Possession', 'Property Law']
  },
  {
    id: 'consumer-complaint-filing',
    title: 'How to Effectively File a Complaint in the District Consumer Disputes Redressal Commission',
    category: 'Consumer Protection',
    date: 'April 25, 2026',
    readTime: '5 min read',
    author: 'Advocate Mohit Bhardwaj',
    excerpt: 'Consumer protection laws empower you to seek redressal for defective products, inadequate services, and unfair trade practices \u2014 but an effective DCDRC complaint requires proper documentation and clear articulation of your grievance.',
    content: [
      'Consumer protection laws in India empower you to seek redressal for defective products, inadequate services, and unfair trade practices. The District Consumer Disputes Redressal Commission (DCDRC) serves as the forum for claims up to Rs. 1 crore, handling thousands of cases annually. However, filing an effective complaint requires proper documentation, clear articulation of grievances, and understanding of the commission\'s procedures.',
      'A well-drafted complaint must clearly identify the opposite party (the seller, manufacturer, or service provider), describe the defect or service failure with specifics, quantify the loss suffered, and present supporting evidence such as purchase invoices, warranty cards, photographs, or service records. The complaint should also specify the relief sought\u2014refund, replacement, repair, or compensation for damages. The DCDRC has the authority to award compensation for loss suffered and punitive damages if the opposite party acts in bad faith.',
      'The DCDRC procedures concern consumer complaints, documentary evidence, hearings, and reliefs available under the Consumer Protection Act.'
    ],
    tags: ['Consumer Protection', 'DCDRC', 'Consumer Complaint', 'Consumer Rights', 'District Commission']
  },
  {
    id: 'mutual-consent-divorce-speedy-process',
    title: 'Mutual Consent Divorce: Procedural Roadmap, 6-Month Waiver & Financial MoU',
    category: 'Matrimonial & Family Law',
    date: 'April 20, 2026',
    readTime: '5 min read',
    author: 'Advocate Akanksha Singh',
    excerpt: 'Mutual consent divorce provides a dignified, expeditious resolution when a marriage has broken down irretrievably. Learn how structured MoUs and statutory cooling waiver work.',
    content: [
      'When both spouses recognize that their matrimonial differences are irreconcilable, Section 13B of the Hindu Marriage Act, 1955 provides a dignified, private, and expedited mechanism for dissolution of marriage.',
      'The key pillar of an uncontested divorce is the Memorandum of Understanding (MoU). This agreement must comprehensively settle: (1) Division of immovable and movable assets, (2) One-time permanent alimony and maintenance, (3) Return of Stridhan items and jewelry, and (4) Definitive arrangements regarding child custody, education expenses, and visitation schedules.',
      'First Motion & Second Motion: The joint petition is first presented (First Motion) where statements of both parties are recorded by the Family Court Judge. While the statute mentions a 6-month waiting period between First and Second Motion, courts have recognized that this cooling-off period can be waived upon filing an application if all terms are settled and continuing the waiting period only prolongs agony.',
      'Advocate Akanksha Singh and our matrimonial practice team prioritize empathy, confidentiality, and speed, helping clients achieve amicable closure and rebuild their futures.'
    ],
    tags: ['Mutual Consent Divorce', 'Family Court', 'Child Custody', 'Alimony', 'Matrimonial Law']
  }
  
];

export const BLOG_POST_ID_ALIASES: Record<string, string> = {
  'rera-builder-agreement': 'rera-homebuyer-remedies',
  'mutual-consent-divorce': 'mutual-consent-divorce-speedy-process',
  'contract-drafting-small-business': 'contract-drafting-commercial-safety',
};
