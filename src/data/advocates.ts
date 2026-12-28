export const advocates = [
  {
    slug: 'mohit-bhardwaj',
    name: 'Mohit Bhardwaj',
    qualifications: 'BA LLB, Chaudhary Charan Singh University. CS Executive (pursuing), Institute of Company Secretaries of India.',
    enrolment: 'D/16379/2025 · 15 September 2025 · Bar Council of Delhi',
    memberships: ['New Delhi Bar Association (Patiala House Court) · 13805', 'Delhi High Court Bar Association · 57064/2026'],
    practice: 'Civil litigation, real estate and RERA proceedings, and consumer disputes.',
  },
  {
    slug: 'akanksha-singh',
    name: 'Akanksha Singh',
    chambersLocation: 'New Delhi and Ghaziabad',
    qualifications: 'BA LLB, Chaudhary Charan Singh University.',
    enrolment: 'D/16811/2025 · 18 September 2025 · Bar Council of Delhi',
    memberships: ['New Delhi Bar Association (Patiala House Court) · 13806'],
    practice: 'Matrimonial and family matters.',
  },
];

export const advocatePath = (slug: string) => `/advocates/${slug}`;
