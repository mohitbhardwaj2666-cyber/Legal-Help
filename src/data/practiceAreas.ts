export interface PracticeArea {
  id: string;
  title: string;
  shortTitle?: string;
  category: 'Litigation' | 'Drafting & Corporate' | 'Tribunals & Specialized' | 'Family & Civil';
  description: string;
  badge?: string;
  iconName: string;
  statutoryReference: string;
  details: string[];
  process: string[];
  keyDocuments: string[];
  faqs?: { question: string; answer: string }[];
  keywords: string[];
}


export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'cheque-bounce',
    title: 'Cheque Bounce (Sec 138 NI Act)',
    shortTitle: 'Cheque Bounce',
    category: 'Litigation',
    badge: 'Section 138 Proceedings',
    description: 'Practice concerning statutory demand notices, complaint drafting, trial proceedings, and applications under Section 143A of the Negotiable Instruments Act.',
    iconName: 'Banknote',
    statutoryReference: 'Section 138 to 148, Negotiable Instruments Act, 1881',
    details: [
      'Drafting & serving mandatory 30-day Statutory Legal Demand Notices with strict evidentiary proof',
      'Filing criminal complaints before Metropolitan Magistrate / Judicial Magistrate courts within limitation',
      'Applications for interim compensation under Section 143A NI Act',
      'Defense representation against false cheque misuse, stolen security cheques, and altered instruments',
      'Compounding and structured debt settlements through Lok Adalats & judicial mediation'
    ],
    process: [
      'Immediate review of Return Memo, Cheque, and debt transaction ledger within 30 days',
      'Issuance of watertight Statutory Demand Notice with postal tracking verification',
      'Filing complaint under Section 138 within 30 days of notice expiry',
      'Pre-summoning evidence and securing summons / bailable warrants against drawer'
    ],
    keyDocuments: [
      'Original Dishonoured Cheque & Bank Return Memo with return reason',
      'Invoices, contracts, purchase orders, or debt acknowledgment receipts',
      'Statutory Legal Notice copy with Speed Post receipt & delivery tracking report',
      'Bank statement reflecting presentation and dishonour dates'
    ],
    keywords: ['cheque bounce', '138 ni act', 'dishonour of cheque', 'interim compensation', '143a', 'bounced cheque', 'cheque fraud', 'statutory legal notice', 'debt recovery', 'negotiable instruments']
  },
  {
    id: 'high-court-appeal',
    title: 'Appeal to High Court & Writ Petitions',
    shortTitle: 'High Court Appeal',
    category: 'Litigation',
    badge: 'Constitutional & Appellate',
    description: 'Appellate and writ proceedings before the Delhi High Court and High Court of Judicature at Allahabad, including First Appeals, Criminal Appeals, Revision Petitions, and petitions under Article 226/227.',
    iconName: 'Scale',
    statutoryReference: 'Article 226/227 Constitution of India, Section 96/100 CPC, Section 374/397 CrPC / BNSS',
    details: [
      'Regular First Appeals (RFA) and First Appeals from Orders (FAO) challenging trial court decrees',
      'Constitutional Writ Petitions (Mandamus, Certiorari, Habeas Corpus, Prohibition) under Art. 226',
      'Petitions under Section 482 CrPC / Sec 528 BNSS for quashing frivolous FIRs and criminal trials',
      'Criminal Appeals and Revisions against conviction or erroneous acquittal orders',
      'Urgent Stay Applications, Injunctions, and Caveat filings to protect immediate rights'
    ],
    process: [
      'Certified Copy Procurement & Limitation Period Analysis',
      'Drafting grounds of appeal identifying substantive errors of law or misappreciation of evidence',
      'Filing in High Court Registry, clearing office objections, and urgent mentioning for listing',
      'Arguing admission hearings, obtaining interim stay orders, and final hearing arguments'
    ],
    keyDocuments: [
      'Certified copies of Trial Court Judgment, Decree, and Charge Sheet/Impugned Order',
      'Complete Trial Court record (Lower Court Record - LCR) & deposition exhibits',
      'Impugned government notifications or administrative orders (for Writs)'
    ],
    keywords: ['high court appeal', 'delhi high court', 'writ petition', 'article 226', 'article 227', 'rfa', 'fao', 'quashing 482', 'criminal appeal', 'stay order', 'civil appeal']
  },
  {
    id: 'service-matters',
    title: 'Service Matters & CAT Tribunal',
    shortTitle: 'Service Matters',
    category: 'Tribunals & Specialized',
    badge: 'Public Employment & CAT',
    description: 'Strategic representation for Central and State government employees, defense personnel, PSU staff, and teachers before the Central Administrative Tribunal (CAT), State Tribunals, and High Courts on employment rights, promotions, and pensionary benefits.',
    iconName: 'Briefcase',
    statutoryReference: 'Administrative Tribunals Act, 1985 & Central Civil Services (CCS) Rules',
    details: [
      'Original Applications (OA) before Central Administrative Tribunal (Principal Bench, New Delhi)',
      'Challenging arbitrary suspension, charge sheets, disciplinary inquiries, and major penalties',
      'Seniority list disputes, promotion denial, Departmental Promotion Committee (DPC) anomalies',
      'Recovery of withheld gratuity, provident fund, and revised pensionary calculations',
      'Wrongful termination, dismissal, and regularization of contractual / ad-hoc staff'
    ],
    process: [
      'Exhausting internal departmental representations and administrative remedies',
      'Drafting and filing Original Application (OA) with grounds of fundamental rights violation',
      'Arguing for interim protective reliefs against transfer or adverse inquiry reports',
      'Enforcing compliance through Contempt Petitions before the Tribunal'
    ],
    keyDocuments: [
      'Appointment order, service book extract, and promotion guidelines/rules',
      'Impugned Charge Sheet, Inquiry Officer (IO) report, and Disciplinary Authority order',
      'Departmental representations and rejection orders'
    ],
    keywords: ['service matters', 'cat', 'central administrative tribunal', 'ccs rules', 'disciplinary inquiry', 'pension dispute', 'promotion denied', 'suspension quash', 'government employee lawyer']
  },
  {
    id: 'drafting-deeds',
    title: 'Drafting of Deeds & Conveyancing',
    shortTitle: 'Drafting of Deeds',
    category: 'Drafting & Corporate',
    badge: 'Deed Drafting',
    description: 'Drafting and registration of property, testamentary, and personal deeds with attention to statutory requirements and the parties’ stated terms.',
    iconName: 'FileText',
    statutoryReference: 'Transfer of Property Act, 1882, Indian Registration Act, 1908 & Indian Stamp Act',
    details: [
      'Sale Deeds, Conveyance Deeds, and Agreements to Sell (ATS) with indemnities',
      'Gift Deeds (Hiba / Gift of Immovable Property) and Relinquishment / Release Deeds',
      'Testamentary Wills, Codicils, Living Wills, and Family Settlement Agreements (FSA)',
      'General Power of Attorney (GPA), Special Power of Attorney (SPA), and Revocation Deeds',
      'Lease Deeds, Rent Agreements, Trust Deeds, and Partnership Deeds'
    ],
    process: [
      'Comprehensive title verification and ownership lineage vetting across 30-year records',
      'Structuring terms with clear consideration clauses, encumbrance indemnities, and exit mechanisms',
      'Calculation of exact stamp duty and local municipal cess',
      'Execution coordination and physical registration before the Sub-Registrar / Registrar office'
    ],
    keyDocuments: [
      'Chain of title documents, mutation extracts (Khatauni / Jamabandi), and sanction plans',
      'ID proofs and passport photos of transferor, transferee, and two independent witnesses',
      'No Objection Certificates (NOC) from builder, authority, or municipal corporation'
    ],
    keywords: ['drafting of deeds', 'sale deed', 'gift deed', 'relinquishment deed', 'will drafting', 'family settlement', 'power of attorney', 'sub registrar registration', 'conveyancing']
  },
  {
    id: 'contract-vetting',
    title: 'Contract Vetting & Commercial Drafting',
    shortTitle: 'Contract Vetting',
    category: 'Drafting & Corporate',
    badge: 'Commercial Safeguards',
    description: 'Protecting enterprise and entrepreneurial interests through meticulous contract drafting, clause-by-clause risk vetting, and negotiation of bespoke commercial agreements preventing hidden liabilities and costly litigation.',
    iconName: 'ShieldCheck',
    statutoryReference: 'Indian Contract Act, 1872 & Specific Relief Act, 1963',
    details: [
      'Master Services Agreements (MSA), Statements of Work (SOW), and Vendor Contracts',
      'Non-Disclosure Agreements (NDA), Non-Compete, and Confidentiality covenants',
      'SaaS, Software Licensing, Data Protection & Intellectual Property Assignment Agreements',
      'Franchise Agreements, Distribution & Supply Chain Contracts',
      'Arbitration & Multi-tier Dispute Resolution clause optimization'
    ],
    process: [
      'Risk profiling & objective mapping of commercial transaction',
      'Clause-by-clause redlining identifying uncapped indemnities, ambiguous SLAs, or one-sided terminations',
      'Direct representation during legal negotiation sessions with counter-parties',
      'Finalizing executable clean drafts with standardized execution schedules'
    ],
    keyDocuments: [
      'Draft contract received from counterparty or commercial deal term sheet',
      'Business scope, deliverables schedule, payment milestones, and technical specifications'
    ],
    keywords: ['contract vetting', 'contract drafting', 'commercial agreements', 'nda', 'msa', 'service level agreement', 'saas contract', 'vendor contract', 'contract lawyer']
  },
  {
    id: 'corporate-secretarial',
    title: 'Corporate & Secretarial Drafting',
    shortTitle: 'Corporate Drafting',
    category: 'Drafting & Corporate',
    badge: 'Governance & Compliance',
    description: 'End-to-end corporate governance advisory, secretarial documentation, and investment agreements for startups, private limited companies, LLPs, and corporate boards navigating MCA regulations and NCLT compliance.',
    iconName: 'Building',
    statutoryReference: 'Companies Act, 2013 & Limited Liability Partnership Act, 2008',
    details: [
      'Founders Agreements, Co-founder equity vesting, and Intellectual Property transfer pacts',
      'Shareholders Agreements (SHA), Share Subscription Agreements (SSA), and Term Sheets',
      'Drafting Board Resolutions, Notice of General Meetings, and Minutes of Meetings',
      'Memorandum of Association (MOA) and Articles of Association (AOA) customization',
      'Advisory on Director liabilities, Oppression and Mismanagement petitions before NCLT'
    ],
    process: [
      'Corporate structuring assessment based on funding stage and equity cap table',
      'Drafting investor protection clauses (Drag-along, Tag-along, ROFR, Pre-emptive rights)',
      'Reviewing MCA statutory filings, corporate registers, and annual secretarial compliances'
    ],
    keyDocuments: [
      'Certificate of Incorporation, MOA, AOA, and existing Cap Table',
      'Investment term sheet or partnership commercial framework'
    ],
    keywords: ['corporate drafting', 'secretarial drafting', 'shareholders agreement', 'sha', 'founders agreement', 'board resolutions', 'nclt', 'companies act 2013', 'startup lawyer']
  },
  {
    id: 'rera',
    title: 'RERA & Real Estate Litigation',
    shortTitle: 'RERA & Real Estate',
    category: 'Tribunals & Specialized',
    badge: 'Homebuyer Protection',
    description: 'Proceedings for homebuyers, flat owners, and associations concerning delayed possession, interest, execution, and title issues before UP RERA and Delhi RERA.',
    iconName: 'Home',
    statutoryReference: 'Real Estate (Regulation and Development) Act, 2016 (RERA)',
    details: [
      'Filing complaints before UP RERA (Greater Noida / Lucknow) and Delhi RERA Authorities',
      'Claims for refund, interest, and other reliefs available for project delivery delays',
      'Securing Recovery Certificates (RC) and enforcing execution through District Magistrate / Revenue Recovery',
      'Challenging illegal layout modifications, super area escalation, and hidden club charges',
      'Appeals before Real Estate Appellate Tribunal (REAT) and High Court'
    ],
    process: [
      'Audit of Allotment Letter, BBA clauses, payment receipts, and RERA registration validity',
      'Drafting concise complaint detailing statutory violation of Section 12, 14, and 18 of RERA',
      'Virtual and physical hearing representation before RERA benches',
      'Post-order execution proceedings for attachment of builder bank accounts or project auction'
    ],
    keyDocuments: [
      'Builder-Buyer Agreement (BBA) / Allotment Letter',
      'Bank statement and all payment receipts / demand letters',
      'Written correspondence and possession delay communications with developer'
    ],
    keywords: ['rera', 'up rera', 'delhi rera', 'builder buyer dispute', 'possession delay', 'builder refund', 'recovery certificate', 'flat delay compensation', 'real estate lawyer']
  },
  {
    id: 'matrimonial',
    title: 'Matrimonial & Family Law',
    shortTitle: 'Matrimonial & Family',
    category: 'Family & Civil',
    badge: 'Empathetic & Firm',
    description: 'Matrimonial and family-law proceedings concerning divorce, domestic violence, custody, maintenance, and financial settlements before Family Courts and High Courts.',
    iconName: 'Users',
    statutoryReference: 'Hindu Marriage Act 1955, Special Marriage Act 1954, PWDVA 2005 & CrPC / BNSS 125',
    details: [
      'Mutual Consent Divorce petitions with seamless waiver of 6-month cooling period (First & Second Motion)',
      'Contested Divorce proceedings based on cruelty, desertion, adultery, and mental incompatibility',
      'Defense and prosecution in Domestic Violence (PWDVA) and Section 498A IPC / Sec 85 BNS matters',
      'Child Custody, Guardianship petitions, and liberal Parental Visitation Rights enforcement',
      'Maintenance and Interim Alimony computation under Section 125 CrPC / Sec 24 HMA'
    ],
    process: [
      'Confidential pre-litigation counseling assessing reconciliation vs clean legal exit',
      'Drafting Memorandum of Understanding (MoU) defining financial terms, stridhan, and custody',
      'Filing petitions before Family Courts with thorough asset/liability disclosure affidavits',
      'Court-directed mediation guidance and swift decree procurement'
    ],
    keyDocuments: [
      'Marriage Certificate / Wedding Photographs / Wedding Invitation Card',
      'Income affidavits, ITRs, salary slips, and bank statements of both spouses',
      'List of Stridhan items and proof of joint investments/properties'
    ],
    keywords: ['matrimonial lawyer', 'divorce lawyer', 'mutual consent divorce', 'contested divorce', 'child custody', 'maintenance 125', 'domestic violence pwdva', '498a', 'family court advocate']
  },
  {
    id: 'consumer',
    title: 'Consumer Protection & Negligence',
    shortTitle: 'Consumer Protection',
    category: 'Tribunals & Specialized',
    badge: 'Consumer Redressal',
    description: 'Dedicated litigation against deficiency of service, medical negligence, deceptive trade practices, and insurance claim rejections before District, State (SCDRC), and National Commissions (NCDRC).',
    iconName: 'Award',
    statutoryReference: 'Consumer Protection Act, 2019',
    details: [
      'Filing complaints before District Consumer Commissions (DCDRC up to ₹50 Lakhs) and SCDRC',
      'Holding private hospitals and doctors accountable for gross medical negligence',
      'Reversing arbitrary health, life, and motor insurance claim repudiations with penalties',
      'Deficient airline, banking, e-commerce, and automobile manufacturer disputes',
      'Seeking compensation for mental harassment, financial distress, and legal costs'
    ],
    process: [
      'Issuing formal pre-litigation Legal Notice granting 15 days to remedy deficiency',
      'Filing consumer complaint with quantified pecuniary loss and medical/expert documentation',
      'Arguments on admission and evidence by way of affidavits',
      'Securing punitive damages and execution of compensation orders'
    ],
    keyDocuments: [
      'Purchase invoice, booking receipt, or service contract',
      'All email trails, grievance tickets, and formal rejection letters from service provider',
      'Medical case sheets, discharge summaries, and expert opinions (for negligence matters)'
    ],
    keywords: ['consumer court', 'consumer protection act 2019', 'medical negligence', 'insurance claim rejected', 'deficiency in service', 'dcdrc', 'ncdrc', 'consumer advocate']
  },
  {
    id: 'commercial-litigation',
    title: 'Commercial Litigation & Arbitration',
    shortTitle: 'Commercial Litigation',
    category: 'Litigation',
    badge: 'Corporate Dispute Resolution',
    description: 'Swift commercial dispute resolution for enterprises, suppliers, and contractors through summary suits under Order 37 CPC, Commercial Courts Act, Section 9 interim measures, and domestic arbitration proceedings.',
    iconName: 'Gavel',
    statutoryReference: 'Commercial Courts Act 2015, Arbitration & Conciliation Act 1996 & Order 37 CPC',
    details: [
      'Summary Suits for debt and unpaid commercial dues under Order 37 CPC for speedy recovery',
      'Initiating Pre-Institution Mediation under Section 12A of the Commercial Courts Act',
      'Appointment of Sole Arbitrator under Section 11 and Section 9 interim injunction petitions',
      'Challenging or enforcing Arbitral Awards under Section 34 & Section 36 of Arbitration Act',
      'Insolvency and Bankruptcy Code (IBC Section 7 & 9) pre-litigation demand notices'
    ],
    process: [
      'Case evaluation, evidence gathering, and calculation of interest as per MSMED Act / Contract',
      'Mandatory pre-institution mediation through District Legal Services Authority (DLSA)',
      'Filing suit before designated Commercial Court benches with statement of truth',
      'Expedited case management hearings and attachment before judgment'
    ],
    keyDocuments: [
      'Signed contract, master agreement, work order, and purchase orders',
      'Invoices, delivery challans, e-way bills, and ledger accounts',
      'Notice under Section 12A / Demand Notice and counter-party replies'
    ],
    keywords: ['commercial litigation', 'order 37 cpc', 'commercial courts act', 'arbitration', 'section 9', 'section 34', 'debt recovery', 'msme recovery', 'corporate dispute']
  },
  {
    id: 'insurance-claims',
    title: 'Insurance Claims & Disputes',
    shortTitle: 'Insurance Claims',
    category: 'Tribunals & Specialized',
    badge: 'Insurance Claims',
    description: 'General information on policy interpretation, claim documentation, repudiation disputes, and remedies available under applicable insurance and consumer-protection law.',
    iconName: 'ShieldCheck',
    statutoryReference: 'Insurance Act, 1938; IRDAI regulations; Consumer Protection Act, 2019',
    details: [
      'Reviewing policy schedules, exclusions, warranties, and claim-notification requirements',
      'Assessing repudiation, under-settlement, delay, and deficiency-in-service issues',
      'Preparing representations and complaints before the insurer and applicable grievance forums',
      'Consumer Commission proceedings concerning health, life, motor, property, and commercial policies'
    ],
    process: [
      'Collecting the policy, proposal form, premium proof, loss records, and insurer correspondence',
      'Checking the claim timeline, surveyor report, policy conditions, and stated reason for rejection',
      'Preparing a factual representation or complaint with supporting documents',
      'Considering the appropriate insurer grievance, Ombudsman, or Consumer Commission route'
    ],
    keyDocuments: [
      'Policy schedule, policy wording, endorsements, and premium receipts',
      'Claim form, claim reference, surveyor report, and repudiation or settlement letter',
      'Medical, repair, police, purchase, ownership, or loss documents relevant to the policy'
    ],
    keywords: ['insurance claim', 'claim repudiation', 'health insurance dispute', 'motor insurance claim', 'life insurance claim', 'insurance ombudsman', 'irdai', 'consumer insurance complaint']
  },
  {
    id: 'criminal-defense',
    title: 'Criminal Defense & Bail Advocacy',
    shortTitle: 'Criminal Defense',
    category: 'Litigation',
    badge: 'Constitutional Liberty',
    description: 'Vigorous defense representation safeguarding personal liberty. We represent clients in Anticipatory Bail, Regular Bail, FIR quashing petitions, cross-examination, and trials before Sessions Courts and High Courts.',
    iconName: 'Shield',
    statutoryReference: 'Bharatiya Nyaya Sanhita (BNS), BNSS / CrPC, Prevention of Corruption Act & Cyber Laws',
    details: [
      'Anticipatory Bail petitions before Sessions Court & High Court for immediate arrest protection',
      'Regular Bail and Default Bail under Section 167(2) CrPC / Section 187 BNSS',
      'Quashing of false FIRs, police complaints, and summons before the High Court',
      'Meticulous cross-examination of prosecution witnesses in criminal trials',
      'Defense in economic offenses, financial frauds, PMLA, and Information Technology Act offenses'
    ],
    process: [
      'Immediate FIR analysis and case diary review to identify arrest vulnerability',
      'Emergency drafting and urgent listing of Anticipatory Bail before Sessions Judge or High Court',
      'Furnishing bail bonds, surety verification, and ensuring zero custodial harassment',
      'Formulating trial strategy and witness cross-examination'
    ],
    keyDocuments: [
      'Copy of First Information Report (FIR) / Complaint / Police Notice under Section 41A / Sec 35 BNSS',
      'Arrest memo, remand application, and medical examination papers (if applicable)',
      'Exculpatory evidence: Call Detail Records (CDR), CCTV footage, alibi documentation, receipts'
    ],
    keywords: ['criminal lawyer', 'anticipatory bail', 'regular bail', 'fir quashing', '482 crpc', 'bns', 'bnss', 'criminal defense advocate', 'bail lawyer delhi']
  },
  {
    id: 'property-disputes',
    title: 'Property Disputes & Partition Suits',
    shortTitle: 'Property Disputes',
    category: 'Family & Civil',
    badge: 'Title & Land Rights',
    description: 'Defending and enforcing ancestral, joint family, and commercial land rights through civil suits for partition, declaration of title, temporary & permanent injunctions, and eviction proceedings.',
    iconName: 'Landmark',
    statutoryReference: 'Code of Civil Procedure, 1908 & Specific Relief Act, 1963',
    details: [
      'Filing Civil Suits for Partition & Separate Possession of ancestral / coparcenary properties',
      'Declaratory Suits for ownership title and cancellation of fraudulent sale deeds',
      'Urgent Applications for Temporary Injunction under Order 39 Rules 1 & 2 CPC against demolition or sale',
      'Eviction petitions against unauthorized occupants, defaulting tenants, or encroachers',
      'Boundary demarcation disputes, easementary rights, and revenue court litigation (SDM / Tehsildar)'
    ],
    process: [
      'Genealogy chart preparation and ancestral title lineage verification across revenue records',
      'Filing plaint with comprehensive site maps, valuation, and court fees',
      'Securing ad-interim status quo / stay orders preventing alienation of disputed land',
      'Court commissioner appointment for physical inspection and preliminary decree for partition'
    ],
    keyDocuments: [
      'All historical title deeds, mutation records, Khata / Khasra / Khatauni extracts',
      'Family pedigree / genealogy tree chart signed by family elders',
      'Photographs, site maps, municipal tax receipts, and electricity bills'
    ],
    keywords: ['property dispute', 'partition suit', 'ancestral property', 'order 39 stay', 'illegal possession', 'title declaration', 'civil lawyer', 'property lawyer delhi']
  },
  {
    id: 'railway-claims',
    title: 'Railway Claims Tribunal (RCT)',
    shortTitle: 'Railway Claims',
    category: 'Tribunals & Specialized',
    badge: 'Statutory Tribunal',
    description: 'Proceedings before the Railway Claims Tribunal concerning accidental death, untoward incidents, passenger injuries, and commercial consignor claims against Indian Railways.',
    iconName: 'TrainFront',
    statutoryReference: 'Railway Claims Tribunal Act, 1987 & Railways Act, 1989',
    details: [
      'Statutory compensation claims (₹8,00,000 for death / specified disability) for untoward train incidents',
      'Accidental fall from train, stampedes, and passenger injury claims before RCT Benches',
      'Commercial claims for loss, destruction, damage, or non-delivery of booked railway freight & cargo',
      'Challenging wrongful rejection of claim petitions by Railway Administration'
    ],
    process: [
      'Obtaining GRP / RPF FIR, Inquest Report, Post-Mortem Report, and DRM Investigation Report',
      'Filing Claim Application within statutory limitation before competent RCT bench',
      'Proving bona fide passenger status through journey tickets, PRS reservation data, or affidavits',
      'Final arguments and securing prompt compensation disbursement through treasury bank accounts'
    ],
    keyDocuments: [
      'Valid train ticket, monthly pass, or UTS booking receipt',
      'GRP / RPF Inquest Panchnama, Post-Mortem Report, and Death Certificate',
      'Legal heir certificate / Surviving member certificate of the deceased'
    ],
    keywords: ['railway claims', 'rct', 'railway claims tribunal', 'untoward incident', 'train accident compensation', 'railways act 1989', 'railway advocate']
  },
  {
    id: 'armed-forces',
    title: 'Armed Forces Tribunal (AFT)',
    shortTitle: 'Armed Forces (AFT)',
    category: 'Tribunals & Specialized',
    badge: 'Defense Personnel Rights',
    description: 'Dedicated legal counsel for serving and retired Army, Navy, and Air Force personnel and their dependents before the Armed Forces Tribunal (AFT) on disability pensions, service grievances, and court-martial appeals.',
    iconName: 'Flag',
    statutoryReference: 'Armed Forces Tribunal Act, 2007, Army Act 1950, Navy Act 1957 & Air Force Act 1950',
    details: [
      'Securing Broadbanding of Disability Pension and War Injury Pension for veterans',
      'Original Applications (OA) challenging unjustified denial of Special Family Pension to war widows',
      'Challenging adverse confidential reports (ACR/OACR), supersession in promotions, and posting grievances',
      'Appeals against General Court Martial (GCM) / Summary Court Martial (SCM) convictions and dismissals'
    ],
    process: [
      'Procurement and audit of Release Medical Board (RMB) / Invaliding Medical Board (IMB) proceedings',
      'Filing statutory appeals before Service Headquarters and subsequently Original Applications before AFT',
      'Invoking landmark Supreme Court precedents on disability attribution and broadbanding benefits',
      'Execution of AFT orders against Principal Controller of Defence Accounts (PCDA)'
    ],
    keyDocuments: [
      'Discharge Book, RMB / IMB Medical Board opinion, and PPO (Pension Payment Order)',
      'Service record extracts, statutory complaints, and rejection orders from MoD / Service HQ'
    ],
    keywords: ['armed forces tribunal', 'aft', 'disability pension', 'broadbanding', 'court martial appeal', 'army lawyer', 'defense personnel rights', 'pcda pension']
  },
  {
    id: 'general-advisory',
    title: 'General Legal Advisory & Opinion',
    shortTitle: 'General Advisory',
    category: 'Litigation',
    badge: 'Comprehensive Counsel',
    description: 'General legal information and written opinions for individuals, entrepreneurs, and families where an issue involves multiple statutes or jurisdictions.',
    iconName: 'HelpCircle',
    statutoryReference: 'Civil, Criminal, Constitutional & Regulatory Laws of India',
    details: [
      'Consultation concerning the stated area of practice',
      'Comprehensive Written Legal Opinions evaluating legal merits, risks, timelines, and costs',
      'Drafting and issuing formal Legal Notices and structured replies to counter notices',
      'Pre-litigation dispute mediation, structured settlement drafting, and risk mitigation roadmap'
    ],
    process: [
      'Document and facts intake review prior to scheduled session',
      'One-on-one consultation (Video Call or In-Chamber at Ghaziabad/Delhi)',
      'Delivery of actionable legal roadmap, statutory remedies, and fee estimation'
    ],
    keyDocuments: [
      'Any notices, communications, contracts, police papers, or orders received',
      'Summary timeline of events and questions to be addressed'
    ],
    keywords: ['general advisory', 'legal opinion', 'legal notice', 'legal consultation', 'advocate consultation', 'lawyer advice', 'pre-litigation', 'legal advice delhi']
  }
];

export const GENERAL_ADVISORY_SERVICE = PRACTICE_AREAS.find(p => p.id === 'general-advisory')!;
