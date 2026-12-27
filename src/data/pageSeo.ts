import { BLOG_POSTS, DEDICATED_PRACTICES } from './publicPages';
import { guideIndex, guidePath, guides, type GuideLanguage } from './legalGuides';

export const siteUrl = 'https://www.bhardwajandsinghassociates.in';
const firm = 'Bhardwaj & Singh Associates';

interface PageSeo {
  title: string;
  description: string;
  type?: 'article';
  language?: GuideLanguage;
  alternates?: Record<GuideLanguage, string>;
}

export const publicPages: Record<string, PageSeo> = {
  '/': {
    title: `${firm} | Advocates in New Delhi & Ghaziabad`,
    description: 'Explore the chambers’ practice areas, office locations, legal notice resources and guides on cheque dishonour, arbitration, digital lending and consumer disputes.',
  },
  '/about': {
    title: `About the Chambers | ${firm}`,
    description: 'About the advocates at Bhardwaj & Singh Associates and their practice before courts and tribunals in Delhi and Uttar Pradesh.',
  },
  '/services': {
    title: `Areas of Practice in Delhi NCR | ${firm}`,
    description: 'Explore practice areas including cheque dishonour, bank and NBFC disputes, arbitration, consumer complaints, property and RERA, and employment law.',
  },
  '/blog': {
    title: `Indian Legal Guides & Articles | ${firm}`,
    description: 'Read guides on payday loans, bank and NBFC recovery harassment, cheque bounce notices, consumer complaints, property disputes and court proceedings.',
  },
  '/contact': {
    title: `Chambers in New Delhi & Ghaziabad | ${firm}`,
    description: 'Find contact details and locations for Bhardwaj & Singh Associates at Patiala House Court in New Delhi and at the Ghaziabad Civil Court.',
  },
};

for (const [slug, practice] of Object.entries(DEDICATED_PRACTICES)) {
  publicPages[`/practice/${slug}`] = {
    title: `${practice.title} | ${firm}`,
    description: practice.intro,
  };
}

for (const post of BLOG_POSTS) {
  publicPages[`/blog/${post.id}`] = {
    title: `${post.title} | ${firm}`,
    description: post.excerpt,
    type: 'article',
  };
}

for (const slug of ['', ...Object.keys(guides)]) {
  const alternates = { en: siteUrl + guidePath('en', slug), hi: siteUrl + guidePath('hi', slug) };
  for (const language of ['en', 'hi'] as const) {
    const copy = slug ? guides[slug].copy[language] : guideIndex[language];
    publicPages[guidePath(language, slug)] = {
      title: copy.title,
      description: copy.description,
      type: slug ? 'article' : undefined,
      language,
      alternates,
    };
  }
}

const utilityTitles: Record<string, string> = {
  '/dashboard': 'Client Login',
  '/admin-messages': 'Chambers Messages',
  '/booking': 'Appointments',
  '/terms': 'Terms of Service',
  '/privacy': 'Privacy Policy',
};

export function pageSeo(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return Object.hasOwn(publicPages, path)
    ? { ...publicPages[path], canonical: siteUrl + path }
    : { title: `${utilityTitles[path] ?? 'Page not found'} | ${firm}`, description: '', type: undefined, canonical: '', language: undefined, alternates: undefined };
}
