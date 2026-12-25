export const noticeEnabled = import.meta.env.VITE_LEGAL_NOTICE_ENABLED === 'true';

export const noticeCategories = {
  recovery: 'Recovery of money',
  cheque_dishonour: 'Cheque dishonour',
  consumer: 'Consumer dispute',
  property: 'Property',
  employment: 'Employment',
  other: 'Other',
} as const;

export const noticeStatuses = {
  draft: 'Draft',
  submitted: 'Submitted',
  under_review: 'Under review',
  clarification_needed: 'Clarification needed',
  awaiting_client_approval: 'Awaiting client approval',
  approved_by_client: 'Approved by client',
  finalised: 'Finalised',
  dispatched: 'Dispatched',
  declined: 'Declined',
} as const;

export type NoticeCategory = keyof typeof noticeCategories;
export type NoticeStatus = keyof typeof noticeStatuses;
export type NoticeIntake = {
  sender: string;
  recipient: string;
  facts: string;
  amount: string;
  dates: string;
  relief: string;
  replyPeriod: string;
  chequeDate: string;
  memoDate: string;
  memoReceivedDate: string;
};

export const emptyNoticeIntake: NoticeIntake = {
  sender: '', recipient: '', facts: '', amount: '', dates: '', relief: '', replyPeriod: '',
  chequeDate: '', memoDate: '', memoReceivedDate: '',
};

export const draftNoticeLabel = 'DRAFT — NOT REVIEWED — NOT FOR DISPATCH';

export function draftNotice(category: NoticeCategory, intake: NoticeIntake) {
  const details = [
    ['From', intake.sender],
    ['To', intake.recipient],
    ['Subject', noticeCategories[category]],
    ['Facts in date order', intake.facts],
    ['Key dates', intake.dates],
    ['Amount', intake.amount],
    ...(category === 'cheque_dishonour' ? [
      ['Cheque date', intake.chequeDate],
      ['Return memo date', intake.memoDate],
      ['Date return memo received', intake.memoReceivedDate],
    ] : []),
    ['Relief requested', intake.relief],
    ['Requested reply period', intake.replyPeriod],
  ];
  return details.filter(([, value]) => value.trim()).map(([label, value]) => `${label}\n${value.trim()}`).join('\n\n');
}

export const noticeDisclaimer = 'Submitting this request does not create an advocate-client relationship. Engagement begins only on written acceptance by the chambers. A notice can be dispatched only after advocate review and your approval. This website provides information and is not an advertisement or solicitation.';
export const noticePrivacyConsent = 'I consent to the chambers using the information and documents I provide to assess this request, communicate with me, and, if separately engaged, prepare and handle the notice. I understand that I can contact the chambers about my data and should upload only material needed for this request.';
