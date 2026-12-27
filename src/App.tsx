import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useParams,
  useLocation,
} from 'react-router-dom';
import { Scale, Briefcase, Users, Hop as Home, Calendar, CircleCheck as CheckCircle, Menu, X, ChevronRight, Phone, Mail, MapPin, Clock, Shield, Award, BookOpen, ArrowLeft, Globe, Search, Landmark, ChevronDown, Gavel, TrainFront, Flag, Banknote, FileText, ShieldCheck, Building, HelpCircle, type LucideIcon } from 'lucide-react';
import { supabase } from './lib/supabase';
import { I18nProvider, useI18n } from './lib/i18n';
import type { User } from '@supabase/supabase-js';
import { PRACTICE_AREAS } from './data/practiceAreas';
import { BLOG_POSTS as DETAILED_BLOG_POSTS } from './data/blogPosts';
import { LENDING_BLOG_POSTS } from './data/lendingBlogPosts';
import { BookingView as ChambersBookingView } from './views/BookingView';
import type { BlogPost } from './types';

const PRACTICE_AREA_ICONS: Record<string, LucideIcon> = {
  Banknote, Scale, Briefcase, FileText, ShieldCheck, Building, Home, Users, Award, Gavel, Shield, Landmark, TrainFront, Flag, HelpCircle,
};

type Page = 'home' | 'about' | 'services' | 'contact' | 'booking' | 'dashboard' | 'blog' | 'admin-messages';

const NAV_PAGES: Page[] = ['home', 'about', 'services', 'blog'];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppContent />
      </BrowserRouter>
    </I18nProvider>
  );
}


function AppContent() {
  const { t, toggleLang } = useI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactMenuOpen, setIsContactMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(() => localStorage.getItem('bci-entry-disclaimer-accepted') === 'true');
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) supabase.from('profiles').select('is_admin').eq('id', session.user.id).maybeSingle().then(({ data }) => setIsAdmin(data?.is_admin === true));
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) supabase.from('profiles').select('is_admin').eq('id', session.user.id).maybeSingle().then(({ data }) => setIsAdmin(data?.is_admin === true));
      else setIsAdmin(false);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigateTo = (page: Page) => {
    setIsMobileMenuOpen(false);
    navigate(page === 'home' ? '/' : `/${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <Scale className="w-12 h-12 text-slate-800 animate-pulse mb-4" />
          <p className="text-slate-600 font-medium">Initializing Secure Environment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-slate-200">
      {!disclaimerAccepted && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4" role="dialog" aria-modal="true" aria-labelledby="entry-disclaimer-title">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-5 flex items-center gap-3"><Scale className="text-amber-700" size={28} /><h1 id="entry-disclaimer-title" className="text-xl font-bold text-slate-950">Website Disclaimer</h1></div>
            <p className="text-sm leading-6 text-slate-700">The information on this website is provided at your request for general informational purposes. It is not an advertisement, solicitation, invitation, inducement, or legal advice, and use of this website does not create an advocate–client relationship.</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">You are visiting voluntarily and should obtain independent legal advice before acting on any information. The chambers does not make any representation about the outcome of a matter through this website.</p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => { window.location.href = 'https://www.google.com'; }} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700">Exit</button>
              <button type="button" onClick={() => { localStorage.setItem('bci-entry-disclaimer-accepted', 'true'); setDisclaimerAccepted(true); }} className="rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white">I Agree / Enter</button>
            </div>
          </div>
        </div>
      )}
      <div className="hidden border-b border-slate-800/90 bg-[#070b12] px-4 py-2 text-[11px] tracking-wide text-slate-300 md:flex md:items-center md:justify-between">
        <div className="flex items-center space-x-4">
          <span className="flex items-center font-medium"><span className="mr-2 h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />Advocates practicing at Delhi High Court, District Courts & RERA</span>
          <span className="text-slate-700">|</span>
          <span className="text-slate-400">Chambers: Patiala House Court, New Delhi · Civil Court, Ghaziabad</span>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => navigateTo('services')} className="flex items-center space-x-1.5 font-semibold text-amber-400 hover:text-amber-300 hover:underline"><Search size={12} className="stroke-[2.5]" /><span>Explore Practice Areas</span></button>
          <span className="text-slate-700">|</span>
          <span className="flex flex-col font-mono font-medium text-slate-300"><a href="tel:+918527200481" className="transition-colors hover:text-amber-300">+91 8527200481</a><a href="tel:+918860369570" className="transition-colors hover:text-amber-300">+91 8860369570</a></span>
        </div>
      </div>

      <nav className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link to="/" className="flex items-center group" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="mr-3.5 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 text-amber-400 shadow-sm transition-all group-hover:bg-slate-900">
                <Scale size={24} />
              </div>
              <div>
                <span className="block font-brand text-lg font-bold tracking-tight text-slate-950 sm:text-xl">BHARDWAJ & SINGH</span>
                <span className="block text-[10px] font-semibold tracking-widest text-slate-500">ASSOCIATES • LEGAL CHAMBERS</span>
              </div>
            </Link>

            <div className="hidden xl:flex items-center space-x-6">
              {NAV_PAGES.map((page) => (
                <Link
                  key={page}
                  to={page === 'home' ? '/' : `/${page}`}
                  className="text-sm font-semibold transition-colors duration-200 text-slate-700 hover:text-amber-700"
                >
                  {t(`nav.${page}`)}
                </Link>
              ))}
              {isAdmin && <Link to="/admin-messages" className="text-sm font-semibold text-slate-700 transition-colors hover:text-amber-700">Messages</Link>}
              <a href="/legal-notice" className="text-sm font-semibold text-slate-700 hover:text-amber-700">Legal Notice</a>
              <a href="/legal-tools" className="text-sm font-semibold text-slate-700 hover:text-amber-700">Legal Tools</a>
              <Link to="/dashboard" className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Client Login</Link>
              <div className="relative group">
                <button type="button" onClick={() => setIsContactMenuOpen((open) => !open)} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 transition-colors hover:text-amber-700" aria-haspopup="true" aria-expanded={isContactMenuOpen}>Contact Us <ChevronDown size={14} /></button>
                <div className={`absolute right-0 top-full z-50 mt-3 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl transition-all ${isContactMenuOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"}`}>
                  <Link to="/contact#write-to-us" className="block rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-800">Write to Us</Link>
                  <Link to="/contact#offices" className="block rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-800">Our Offices</Link>
                </div>
              </div>              <div className="ml-2 flex items-center space-x-4 border-l border-slate-200 pl-5">
                <button
                  onClick={toggleLang}
                  className="flex items-center space-x-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
                >
                  <Globe size={14} className="text-amber-700" />
                  <span>{t('lang.label')}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 xl:hidden">
              <button
                onClick={toggleLang}
                className="flex items-center space-x-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-medium text-slate-700"
              >
                <Globe size={14} />
                <span>{t('lang.label')}</span>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                className="text-slate-600 hover:text-slate-900 focus:outline-none p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="absolute w-full border-b border-slate-200 bg-white shadow-xl xl:hidden">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <div className="border-b border-slate-100 pb-3">
                <p className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-500">Contact Us</p>
                <Link to="/contact#write-to-us" onClick={() => setIsMobileMenuOpen(false)} className="block rounded-md px-4 py-2.5 text-sm text-slate-700 hover:bg-amber-50">Write to Us</Link>
                <Link to="/contact#offices" onClick={() => setIsMobileMenuOpen(false)} className="block rounded-md px-4 py-2.5 text-sm text-slate-700 hover:bg-amber-50">Our Offices</Link>
                <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block rounded-md px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-50">Client Login</Link>
              </div>
              {NAV_PAGES.map((page) => (
                <Link
                  key={page}
                  to={page === 'home' ? '/' : `/${page}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full rounded-md px-4 py-3 text-left text-base font-medium text-slate-700 hover:bg-amber-50 hover:text-amber-800"
                >
                  {page === 'dashboard' ? t('nav.portal') : t(`nav.${page}`)}
                </Link>
              ))}
              {isAdmin && <Link to="/admin-messages" onClick={() => setIsMobileMenuOpen(false)} className="block w-full rounded-md px-4 py-3 text-left text-base font-medium text-slate-700 hover:bg-amber-50 hover:text-amber-800">Messages</Link>}
              <a href="/legal-notice" className="block w-full rounded-md px-4 py-3 text-left text-base font-medium text-slate-700 hover:bg-amber-50 hover:text-amber-800">Legal Notice</a>
              <a href="/legal-tools" className="block w-full rounded-md px-4 py-3 text-left text-base font-medium text-slate-700 hover:bg-amber-50 hover:text-amber-800">Legal Tools</a>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<HomeView navigateTo={navigateTo} />} />
          <Route path="/about" element={<AboutView navigateTo={navigateTo} />} />
          <Route path="/services" element={<ServicesView />} />
          <Route path="/practice/digital-lending-nbfc" element={<PracticeAreaPage slug="digital-lending-nbfc" navigateTo={navigateTo} />} />
          <Route path="/practice/consumer-protection" element={<PracticeAreaPage slug="consumer-protection" navigateTo={navigateTo} />} />
          <Route path="/practice/arbitration" element={<PracticeAreaPage slug="arbitration" navigateTo={navigateTo} />} />
          <Route path="/practice/employment-service-law" element={<PracticeAreaPage slug="employment-service-law" navigateTo={navigateTo} />} />
          <Route path="/blog" element={<BlogView />} />
          <Route path="/blog/:id" element={<BlogPostView />} />
          <Route path="/contact" element={<ContactView user={user} />} />
          <Route path="/admin-messages" element={<AdminMessagesView user={user} isAdmin={isAdmin} />} />
          <Route
  path="/booking"
  element={
    <ChambersBookingView
      user={
        user
          ? {
              id: user.id,
              email: user.email ?? '',
              full_name: user.user_metadata?.full_name ?? '',
              phone: user.user_metadata?.phone ?? '',
              created_at: user.created_at,
            }
          : null
      }
    />
  }
/>
          <Route path="/dashboard" element={<DashboardView user={user} />} />
          <Route path="/terms" element={<TermsView />} />
          <Route path="/privacy" element={<PrivacyView />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <Link to="/" className="inline-flex items-center gap-3 text-white"><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-amber-400"><Scale size={23} /></span><span><span className="font-display block text-lg font-bold">BHARDWAJ & SINGH ASSOCIATES</span><span className="block text-[10px] font-bold tracking-wider text-amber-400">ADVOCATES & LEGAL CONSULTANTS</span></span></Link>
              <p className="mt-5 text-sm leading-6 text-slate-300">Advocates appearing before the Delhi High Court, District Courts, UP RERA, CAT, NCLT, and other listed forums.</p>
            </div>
            <div><h3 className="text-xs font-bold uppercase tracking-widest text-white">Listed Practice Areas</h3><ul className="mt-5 space-y-3 text-sm">{PRACTICE_AREAS.slice(0, 6).map((area) => <li key={area.id}><Link to="/services" className="hover:text-amber-300">{area.shortTitle || area.title}</Link></li>)}<li><Link to="/services" className="text-amber-300 hover:text-amber-200">All listed practice areas</Link></li></ul></div>
            <div><h3 className="text-xs font-bold uppercase tracking-widest text-white">Contact Details</h3><ul className="mt-5 space-y-4 text-sm leading-5"><li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-amber-400" /><span><strong className="block text-amber-300">Primary Office Address</strong>LE/A 603, Luxuria Estate, Sector 6, Aditya World City,<br />Ghaziabad 201002<br /><strong className="mt-2 block text-slate-200">Patiala House Court Chamber</strong>Chamber 160, Patiala House Court,<br />New Delhi – 110001<br /><strong className="mt-2 block text-slate-200">Ghaziabad Civil Court Chamber</strong>E-88, Collectorate Compound, Civil Court,<br />Raj Nagar, Ghaziabad – 201001</span></li><li className="flex items-center gap-2"><Phone size={16} className="shrink-0 text-amber-400" /><span><a href="tel:+918527200481" className="block hover:text-amber-300">+91 8527200481</a><a href="tel:+918860369570" className="block hover:text-amber-300">+91 8860369570</a></span></li><li className="flex items-start gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-amber-400" /><span><a href="mailto:bhardwajandsinghassociates@gmail.com" className="hover:text-amber-300">bhardwajandsinghassociates@gmail.com</a><br /><a href="mailto:adv.mohit.bhardwaj1@gmail.com" className="hover:text-amber-300">adv.mohit.bhardwaj1@gmail.com</a><br /><a href="mailto:akanksha.my21@gmail.com" className="hover:text-amber-300">akanksha.my21@gmail.com</a></span></li><li className="flex items-start gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-amber-400" /><span>Mon – Fri: 10:00 AM – 7:00 PM<br />Sat: 10:00 AM – 2:00 PM</span></li></ul></div>
          </div>
          <div className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-400"><p><span className="font-semibold text-slate-300">Bar Council of India Disclaimer:</span> As per Bar Council of India rules, this information is provided only for informational purposes.</p><div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Bhardwaj & Singh Associates. All rights reserved.</p><div className="flex gap-5"><Link to="/privacy" className="hover:text-amber-300">Privacy Policy</Link><Link to="/terms" className="hover:text-amber-300">Terms of Service</Link><Link to="/contact" className="hover:text-amber-300">Chambers Location</Link></div></div></div>
        </div>
      </footer>

    </div>
  );
}

function HomeView({ navigateTo }: { navigateTo: (page: Page) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const noticeQuery = searchQuery.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const matchesNotice = /\b(?:notice|arbitration)\b|\b(?:cheque|check)\s+(?:bounc(?:e|ed|ing)|dishonou?r(?:ed)?)\b|\bdishonou?r(?:ed)?\s+(?:of\s+(?:(?:a|the)\s+)?)?(?:cheque|check)\b/.test(noticeQuery);
  const matchingTool = [
    { query: /\b(?:rent|rental|lease) agreement\b/, path: 'rent-agreement', label: 'Rent Agreement' },
    { query: /\baffidavit\b/, path: 'affidavit', label: 'Affidavit' },
    { query: /\bconsumer complaint\b/, path: 'consumer-complaint', label: 'Consumer Complaint' },
    { query: /\bsale deed\b/, path: 'sale-deed', label: 'Sale Deed' },
    { query: /\bpower of attorney\b/, path: 'power-of-attorney', label: 'Power of Attorney' },
    { query: /\b(?:cheque|check)\b.*\b(?:calculator|timeline)\b/, path: 'cheque-bounce', label: 'Cheque Bounce Timeline' },
  ].find(tool => tool.query.test(noticeQuery));
  const searchDestination = matchingTool ? `/legal-tools/${matchingTool.path}` : matchesNotice ? '/legal-notice' : null;
  const [activePracticeFilter, setActivePracticeFilter] = useState<'all' | 'Litigation' | 'Drafting & Corporate' | 'Tribunals & Specialized' | 'Family & Civil'>('all');
  const practiceFilters = [
    { label: 'All Key Areas', value: 'all' },
    { label: 'Litigation & Court Appeals', value: 'Litigation' },
    { label: 'Deeds & Contract Drafting', value: 'Drafting & Corporate' },
    { label: 'RERA, CAT & Tribunals', value: 'Tribunals & Specialized' },
    { label: 'Matrimonial & Property', value: 'Family & Civil' },
  ] as const;
  const visiblePracticeAreas = (activePracticeFilter === 'all'
    ? PRACTICE_AREAS.slice(0, 8)
    : PRACTICE_AREAS.filter((area) => area.category === activePracticeFilter)).slice(0, 8);

  return (
    <div className="flex flex-col w-full">
      <section className="relative overflow-hidden border-b border-slate-800/90 bg-slate-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#d4af37 1.2px, transparent 1.2px)', backgroundSize: '32px 32px' }} />
        <div className="pointer-events-none absolute -right-12 -top-12 h-96 w-96 rounded-full bg-amber-600/10 blur-3xl" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 sm:px-6 lg:flex-row lg:px-8">
          <div className="max-w-3xl lg:w-3/5">
            <div className="mb-6 inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-slate-900/90 px-4 py-1.5 text-xs font-semibold text-amber-400 shadow-inner">
              <Shield size={14} />
              <span>Delhi High Court • District Courts • RERA • CAT • Tribunals</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Civil and Criminal Matters.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Bhardwaj & Singh Associates is a legal practice with information on appearances before the Delhi High Court, District Courts, UP RERA, CAT, NCLT, and other tribunals, together with listed areas of practice.
            </p>
            <form className="mt-8 max-w-2xl" onSubmit={(event) => {
              event.preventDefault();
              if (searchDestination) window.location.assign(searchDestination);
              else navigateTo('services');
            }}>
              <label htmlFor="matter-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">Search your legal matter or problem</label>
              <div className="relative">
                <Search size={18} className="pointer-events-none absolute inset-y-0 left-4 my-auto text-amber-600" />
                <input
                  id="matter-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Legal notice, cheque bounce, RERA, divorce..."
                  className="w-full rounded-2xl border border-slate-700/80 bg-white py-3.5 pl-11 pr-10 text-sm font-medium text-slate-950 placeholder-slate-400 shadow-2xl outline-none transition-all focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20"
                />
                {searchQuery && <button type="button" onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 px-3.5 text-slate-400 hover:text-slate-700" aria-label="Clear search"><X size={16} /></button>}
              </div>
              <div aria-live="polite">
                {searchDestination && <a href={searchDestination} className="mt-2 block rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 hover:border-amber-400">
                  <span className="block font-semibold text-amber-300">{matchingTool?.label ?? 'Legal Notice'}</span>
                  {matchingTool ? 'Open the legal tool' : 'Bank and NBFC notices, arbitration notices, and cheque dishonour'}
                </a>}
              </div>
            </form>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="/legal-notice#draft" className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300">
                <FileText size={16} aria-hidden="true" /> Request a legal notice
              </a>
              <a href="/legal-tools" className="rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">Legal documents &amp; tools</a>
              <button onClick={() => navigateTo('services')} className="rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800">View areas of practice</button>
              <Link to="/dashboard" className="rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800">Client Login</Link>
            </div>
          </div>
          <div className="hidden h-96 w-full max-w-md grid-cols-2 gap-4 lg:grid">
            <div className="flex translate-y-8 flex-col justify-end rounded-xl border border-slate-600 bg-slate-800/90 p-6 shadow-2xl"><Briefcase size={32} className="mb-4 text-amber-400" /><h3 className="font-display text-xl font-semibold">Commercial</h3></div>
            <div className="flex flex-col justify-end rounded-xl border border-slate-600 bg-slate-800/90 p-6 shadow-2xl"><Home size={32} className="mb-4 text-amber-400" /><h3 className="font-display text-xl font-semibold">RERA & Property</h3></div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">Delhi</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">High Court</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">UP</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">RERA</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">CAT</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Tribunal</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">15</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Listed areas</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">Practice Areas</span>
              <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Practice Areas</h2>
              <p className="mt-2 text-base text-slate-700 sm:text-lg">Practice information covering High Courts, District Courts, and statutory tribunals.</p>
            </div>
            <button onClick={() => navigateTo('services')} className="inline-flex items-center self-start text-sm font-bold uppercase tracking-wide text-slate-950 hover:text-amber-700 lg:self-auto">View all 15 practice areas <ChevronRight size={17} className="ml-1 text-amber-600" /></button>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {practiceFilters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActivePracticeFilter(filter.value)}
                className={`rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-colors ${activePracticeFilter === filter.value ? 'border-slate-950 bg-slate-950 text-amber-300 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:text-slate-950'}`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visiblePracticeAreas.map((area) => {
              const Icon = PRACTICE_AREA_ICONS[area.iconName] ?? Scale;
              const shortDescription = area.description.length > 170 ? `${area.description.slice(0, 170).trimEnd()}...` : area.description;
              return (
                <article key={area.id} className="flex min-h-[390px] flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-15 w-15 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-950"><Icon size={29} /></div>
                    {area.badge && <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-right text-[10px] font-bold uppercase tracking-wide text-amber-800">{area.badge}</span>}
                  </div>
                  <h3 className="font-display mt-6 text-2xl font-bold leading-tight text-slate-950">{area.title}</h3>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-slate-600">{area.statutoryReference}</p>
                  <p className="mt-5 text-sm leading-6 text-slate-700">{shortDescription}</p>
                  <div className="mt-auto border-t border-slate-100 pt-5">
                    <button onClick={() => navigateTo('services')} className="inline-flex items-center text-sm font-bold text-slate-950 hover:text-amber-700">Details <ChevronRight size={16} className="ml-1 text-amber-600" /></button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button onClick={() => navigateTo('services')} className="rounded-2xl bg-slate-950 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition-colors hover:bg-slate-800">Browse complete practice catalog <span className="hidden sm:inline">(Cheque Bounce, CAT, Writs, Deeds, Corporate)</span> <ChevronRight size={17} className="ml-1 inline" /></button>
          </div>
        </div>
      </section>

    </div>
  );
}

function AboutView({ navigateTo }: { navigateTo: (page: Page) => void }) {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="md:flex">
            <div className="md:w-2/5 bg-slate-200 relative min-h-[400px]">
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-300 p-8 text-center">
                <Scale size={64} className="mb-6 opacity-50" />
                <p className="text-sm font-medium tracking-widest uppercase mb-2">Advocate</p>
                <h2 className="text-3xl font-bold text-white">Mohit Bhardwaj</h2>
                <p className="mt-4 italic">"Professional information and areas of practice."</p>
              </div>
            </div>
            <div className="md:w-3/5 p-8 md:p-12 lg:p-16">
              <h1 className="text-3xl font-bold text-slate-900 mb-6">Profile & Philosophy</h1>
              <div className="w-12 h-1 bg-blue-700 rounded mb-8"></div>
              <div className="prose prose-slate prose-lg">
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Advocate Mohit Bhardwaj practices before the Delhi High Court and District Courts. The verified professional particulars are listed below.
<br /><strong>Qualifications:</strong> BA LLB, Chaudhary Charan Singh University; CS Executive (Pursuing), Institute of Company Secretaries of India (ICSI).<br /><strong>Enrolment:</strong> D/16379/2025, 15 September 2025, Bar Council of Delhi (original and current roll).<br /><strong>Bar associations:</strong> New Delhi Bar Association (Patiala House Court) – 13805; Delhi High Court Bar Association – 57064/2026.
                </p>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Professional focus includes civil litigation, real-estate and RERA proceedings, and consumer disputes before the listed courts and forums.
                </p>
                <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-4 flex items-center">
                  <Award size={20} className="mr-2 text-blue-700" /> Professional Focus
                </h3>
                <ul className="list-none space-y-2 text-slate-600">
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> District Court Bar Association</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Real Estate & RERA Authority Proceedings</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Consumer Disputes Redressal Forums</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Insurance Claims & Disputes</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Cheque Bounce (Section 138 NI Act)</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> High Court Appeals & Writ Petitions</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Service Matters & CAT Tribunal</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Commercial Litigation & Arbitration</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Criminal Defense & Bail Advocacy</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Armed Forces Tribunal</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> General Legal Advisory & Opinion</li>
                </ul>
              </div>
              <div className="mt-12 pt-8 border-t border-slate-100">
                <button
                  onClick={() => navigateTo('contact')}
                  className="bg-slate-900 text-white px-6 py-3 rounded font-medium hover:bg-slate-800 transition-colors inline-flex items-center"
                >
                  Get in Touch <ChevronRight size={18} className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
  <div className="md:flex">
    <div className="md:w-2/5 bg-slate-200 relative min-h-[400px]">
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-300 p-8 text-center">
        <Scale size={64} className="mb-6 opacity-50" />
        <p className="text-sm font-medium tracking-widest uppercase mb-2">Advocate</p>
        <h2 className="text-3xl font-bold text-white">Akanksha Singh</h2>
        <p className="mt-4 italic">"Professional information and areas of practice."</p>
      </div>
    </div>
    <div className="md:w-3/5 p-8 md:p-12 lg:p-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Profile & Philosophy</h1>
      <div className="w-12 h-1 bg-blue-700 rounded mb-8"></div>
      <div className="prose prose-slate prose-lg">
        <p className="text-slate-600 mb-6 leading-relaxed">
          Advocate Akanksha Singh practices in matrimonial and family matters. Verified particulars: BA LLB, Chaudhary Charan Singh University; enrolment D/16811/2025 dated 18 September 2025 with the Bar Council of Delhi (original and current roll); New Delhi Bar Association (Patiala House Court) – 13806.
        </p>
        <p className="text-slate-600 mb-6 leading-relaxed">
          The listed practice areas are provided for general information and should be considered with the facts and applicable law of each matter.
        </p>
        <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-4 flex items-center">
          <Award size={20} className="mr-2 text-blue-700" /> Professional Focus
        </h3>
        <ul className="list-none space-y-2 text-slate-600">
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Matrimonial & Divorce Proceedings</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Domestic Violence (PWDVA) Cases</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Child Custody & Maintenance Matters</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Drafting of Deeds & Conveyancing</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Contract Vetting & Commercial Drafting</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Corporate & Secretarial Drafting</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Property Disputes & Partition Suits</li>
          <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-green-600" /> Railway Claims Tribunal</li>
        </ul>
      </div>
      <div className="mt-12 pt-8 border-t border-slate-100">
        <button
          onClick={() => navigateTo('contact')}
          className="bg-slate-900 text-white px-6 py-3 rounded font-medium hover:bg-slate-800 transition-colors inline-flex items-center"
        >
          Get in Touch <ChevronRight size={18} className="ml-2" />
        </button>
      </div>
    </div>
  </div>
</div>
      </div>
    </div>
  );
}

function ServicesView() {
  const services = PRACTICE_AREAS;
  const dedicatedPages = [
    { href: '/practice/digital-lending-nbfc', title: 'Digital Lending & NBFC Disputes', text: 'RBI Digital Lending Directions, recovery communications, and lending documentation.' },
    { href: '/practice/consumer-protection', title: 'Consumer Protection', text: 'Consumer commissions, banking, insurance, fintech, and service-deficiency matters.' },
    { href: '/practice/arbitration', title: 'Arbitration', text: 'Arbitration clauses, interim measures, tribunal proceedings, and awards.' },
    { href: '/practice/employment-service-law', title: 'Employment & Service Law', text: 'Employment documentation, disciplinary matters, promotions, and service remedies.' },
  ];

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Areas of Expertise</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Areas of practice in the Delhi High Court and District Courts jurisdiction.</p>
        </div>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Dedicated practice pages">
          {dedicatedPages.map((page) => (
            <Link key={page.href} to={page.href} className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-amber-300 hover:bg-amber-50/40">
              <h2 className="font-display text-lg font-bold text-slate-950">{page.title}</h2>
              <p className="mt-2 text-xs leading-5 text-slate-600">{page.text}</p>
              <span className="mt-3 inline-block text-xs font-bold text-amber-700">View page →</span>
            </Link>
          ))}
        </section>
        <div className="space-y-12">
          {services.map((service, index) => {
            const ServiceIcon = PRACTICE_AREA_ICONS[service.iconName] || Scale;
            return (
            <div key={service.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden md:flex flex-row-reverse group">
              <div className={`md:w-1/3 bg-slate-100 flex items-center justify-center p-12 ${index % 2 === 0 ? 'md:order-last border-l' : 'md:border-r border-slate-200'}`}>
                <ServiceIcon size={80} className="text-slate-300 group-hover:text-slate-400 transition-colors duration-500" />
              </div>
              <div className="md:w-2/3 p-8 md:p-12">
                <div className="flex items-center flex-wrap gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center">
                    <ServiceIcon size={20} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">{service.title}</h2>
                  {service.badge && (
                    <span className="text-xs font-semibold uppercase tracking-wide bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>
                {service.statutoryReference && (
                  <p className="text-xs font-medium text-slate-500 mb-4 uppercase tracking-wide">{service.statutoryReference}</p>
                )}
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">{service.description}</p>
                <div className="bg-slate-50 rounded-lg p-6 border border-slate-100 mb-6">
                  <h4 className="font-semibold text-slate-900 mb-4 flex items-center">
                    <BookOpen size={18} className="mr-2" /> Key Services
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-slate-700 text-sm">
                        <CheckCircle size={16} className="text-slate-400 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {service.process && service.process.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                      <ChevronRight size={18} className="mr-1" /> Our Process
                    </h4>
                    <ol className="space-y-2">
                      {service.process.map((step, idx) => (
                        <li key={idx} className="flex items-start text-slate-600 text-sm">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center mr-3 mt-0.5">{idx + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {service.keyDocuments && service.keyDocuments.length > 0 && (
                  <div className="mb-2">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                      <FileText size={18} className="mr-2" /> Documents You'll Need
                    </h4>
                    <ul className="space-y-2">
                      {service.keyDocuments.map((doc, idx) => (
                        <li key={idx} className="flex items-start text-slate-600 text-sm">
                          <CheckCircle size={16} className="text-slate-400 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const DEDICATED_PRACTICES = {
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

function PracticeAreaPage({ slug, navigateTo }: { slug: keyof typeof DEDICATED_PRACTICES; navigateTo: (page: Page) => void }) {
  const practice = DEDICATED_PRACTICES[slug];
  useEffect(() => {
    document.title = `${practice.title} | Bhardwaj & Singh Associates`;
  }, [practice.title]);
  return (
    <div className="flex-grow bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link to="/services" className="text-sm font-semibold text-slate-600 hover:text-amber-700">← All areas of practice</Link>
        <article className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <header className="border-b border-slate-800 bg-slate-950 px-6 py-10 text-white sm:px-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Area of Practice</span>
            <h1 className="font-display mt-3 text-4xl font-bold leading-tight sm:text-5xl">{practice.title}</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">{practice.intro}</p>
            <p className="mt-4 text-sm text-slate-400">Jurisdiction information: {practice.locations}.</p>
          </header>
          <div className="grid gap-10 px-6 py-8 sm:px-10 lg:grid-cols-2">
            <section><h2 className="font-display text-2xl font-bold text-slate-950">Relevant legal framework</h2><ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">{practice.laws.map((law) => <li key={law} className="flex gap-2"><span className="text-amber-700">•</span>{law}</li>)}</ul></section>
            <section><h2 className="font-display text-2xl font-bold text-slate-950">Matters covered</h2><ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">{practice.covers.map((item) => <li key={item} className="flex gap-2"><span className="text-amber-700">•</span>{item}</li>)}</ul></section>
          </div>
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-6 sm:px-10"><p className="text-xs leading-5 text-slate-600">This page provides general information about an area of practice. It is not legal advice, does not create a solicitor-client relationship, and does not make any representation about the outcome of a matter.</p><button onClick={() => navigateTo('contact')} className="mt-5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-amber-400 hover:text-amber-800">Contact chambers</button></div>
        </article>
      </div>
    </div>
  );
}

function AdminMessagesView({ user, isAdmin }: { user: User | null; isAdmin: boolean }) {
  const [messages, setMessages] = useState<Array<{ id: string; name: string; email: string; phone: string | null; message: string; created_at: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !isAdmin) { setLoading(false); return; }
    supabase.from('contact_messages').select('id, name, email, phone, message, created_at').order('created_at', { ascending: false }).then(({ data }) => {
      setMessages(data ?? []);
      setLoading(false);
    });
  }, [user, isAdmin]);

  if (!user) return <div className="flex-grow bg-slate-50 px-4 py-20 text-center"><h1 className="text-2xl font-bold text-slate-900">Please log in</h1><p className="mt-2 text-slate-600">Sign in with an authorised chambers account to view messages.</p></div>;
  if (!isAdmin) return <div className="flex-grow bg-slate-50 px-4 py-20 text-center"><h1 className="text-2xl font-bold text-slate-900">No access</h1><p className="mt-2 text-slate-600">This page is restricted to authorised chambers administrators.</p></div>;
  return <div className="flex-grow bg-slate-50 py-12"><div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><h1 className="text-3xl font-bold text-slate-900">Contact Messages</h1><p className="mt-2 text-slate-600">Messages submitted through the contact form.</p>{loading ? <p className="mt-8 text-slate-600">Loading messages…</p> : messages.length === 0 ? <p className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-slate-600">No messages yet.</p> : <div className="mt-8 space-y-5">{messages.map((item) => <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex flex-col justify-between gap-2 sm:flex-row"><div><h2 className="font-semibold text-slate-900">{item.name}</h2><p className="text-sm text-slate-600">{item.email}{item.phone ? ` · ${item.phone}` : ''}</p></div><time className="text-xs text-slate-500">{new Date(item.created_at).toLocaleString('en-IN')}</time></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.message}</p></article>)}</div>}</div></div>;
}

function ContactView({ user }: { user: User | null }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      const { data: inserted, error } = await supabase
        .from('contact_messages')
        .insert({ name: formData.name, email: formData.email, phone: formData.phone, message: formData.message, user_id: user.id })
        .select('id')
        .single();
      if (error) throw error;
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      if (inserted?.id) {
        supabase.functions
          .invoke('contact-notify', { body: { message_id: inserted.id } })
          .catch((notifyError) => console.error('Contact notification failed (message is still saved):', notifyError));
      }
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus('error');
    }
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact Our Chambers</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Reach out for general inquiries or locate our offices.</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <div id="offices" className="lg:w-1/3 space-y-6">
            <div className="bg-slate-900 text-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-6">Office Details</h3>
              <div className="space-y-6">
                <div className="flex">
                  <MapPin className="text-slate-400 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-200 mb-1">Chambers</h4>
                    <p className="text-slate-400 text-sm leading-relaxed"><span className="block text-slate-300"><strong className="block text-amber-300">Primary Office Address</strong>LE/A 603, Luxuria Estate, Sector 6, Aditya World City, Ghaziabad 201002</span><strong className="mt-3 block text-slate-200">Patiala House Court Chamber</strong>Chamber 160, Patiala House Court,<br />New Delhi – 110001<br /><strong className="mt-3 block text-slate-200">Ghaziabad Civil Court Chamber</strong>E-88, Collectorate Compound, Civil Court,<br />Raj Nagar, Ghaziabad – 201001</p>
                  </div>
                </div>
                <div className="flex">
                  <Phone className="text-slate-400 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-200 mb-1">Phone</h4>
<p className="text-slate-400 text-sm"><a href="tel:+918527200481" className="block hover:text-white">+91 8527200481</a><a href="tel:+918860369570" className="block hover:text-white">+91 8860369570</a></p>
                  </div>
                </div>
                <div className="flex">
                  <Mail className="text-slate-400 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-200 mb-1">Email</h4>
                    <p className="text-slate-400 text-sm"><a href="mailto:bhardwajandsinghassociates@gmail.com" className="hover:text-white">bhardwajandsinghassociates@gmail.com</a><br />adv.mohit.bhardwaj1@gmail.com<br />akanksha.my21@gmail.com</p>
                  </div>
                </div>
                <div className="flex">
                  <Clock className="text-slate-400 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-200 mb-1">Hours</h4>
                    <p className="text-slate-400 text-sm">Mon - Fri: 10:00 AM - 7:00 PM<br />Sat: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div id="write-to-us" className="lg:w-2/3 bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
            {!user && (
              <div className="mb-6 bg-blue-50 text-blue-800 border border-blue-200 rounded-md p-4">
                <p className="font-medium">Please log in to your client portal to send a message. This ensures we can respond to your inquiry securely.</p>
                <Link to="/dashboard" className="mt-3 inline-flex rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Client Login</Link>
              </div>
            )}
            {status === 'success' && (
              <div className="mb-6 bg-green-50 text-green-800 border border-green-200 rounded-md p-4 flex items-center">
                <CheckCircle size={20} className="mr-3 text-green-500" />
                <p className="font-medium">Message sent successfully. Our team will contact you shortly.</p>
              </div>
            )}
            {status === 'error' && user && (
              <div className="mb-6 bg-red-50 text-red-800 border border-red-200 rounded-md p-4">
                <p className="font-medium">Failed to send message. Please try again later.</p>
              </div>
            )}
            {status === 'error' && !user && (
              <div className="mb-6 bg-red-50 text-red-800 border border-red-200 rounded-md p-4">
                <p className="font-medium">Authentication required. Please log in to send a message.</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6" style={{ opacity: user ? 1 : 0.5, pointerEvents: user ? 'auto' : 'none' }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input type="text" required disabled={!user} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors disabled:bg-slate-100 disabled:text-slate-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" required disabled={!user} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors disabled:bg-slate-100 disabled:text-slate-500" placeholder="+91 90000 00000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input type="email" required disabled={!user} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors disabled:bg-slate-100 disabled:text-slate-500" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Brief details of your inquiry</label>
                <textarea required rows={5} disabled={!user} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors resize-none disabled:bg-slate-100 disabled:text-slate-500" placeholder="Describe your legal issue..."></textarea>
              </div>
              <button type="submit" disabled={status === 'loading' || !user} className="w-full bg-slate-900 text-white font-medium py-4 rounded-md hover:bg-slate-800 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed flex justify-center items-center">
                {status === 'loading' ? <span className="animate-pulse">Sending...</span> : 'Send Message'}
              </button>
              <p className="text-xs text-slate-500 text-center mt-4">* Please do not share highly sensitive or confidential information through this form.</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingView({ user, navigateTo }: { user: User | null; navigateTo: (page: Page) => void }) {
const [step, setStep] = useState(1);
const [bookingData, setBookingData] = useState({ service: 'RERA', date: '', time: '10:00', name: '', phone: '', mode: 'video', location: 'Primary Office Address' });
const [isProcessing, setIsProcessing] = useState(false);
const [errorMsg, setErrorMsg] = useState('');
const [transactionId, setTransactionId] = useState('');
const [showConfirmModal, setShowConfirmModal] = useState(false);
const [paymentConfirmed, setPaymentConfirmed] = useState(false);
const [bookedTimes, setBookedTimes] = useState<string[]>([]);
const [checkingAvailability, setCheckingAvailability] = useState(false);

const ALL_TIME_SLOTS = ['10:00', '11:30', '14:00', '16:00', '17:30'];

const getMinDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

const getMaxDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return d.toISOString().split('T')[0];
};

useEffect(() => {
  if (!bookingData.date) { setBookedTimes([]); return; }
  let cancelled = false;
  setCheckingAvailability(true);
  supabase
    .rpc('get_booked_times', { p_date: bookingData.date })
    .then(({ data, error }) => {
      if (cancelled) return;
      if (error) {
        console.error('Error checking slot availability:', error);
        setBookedTimes([]);
      } else {
        const times = (data ?? []).map((row: { time: string } | string) =>
          typeof row === 'string' ? row : row.time
        );
        setBookedTimes(times);
        if (times.includes(bookingData.time)) {
          const nextFree = ALL_TIME_SLOTS.find((t) => !times.includes(t));
          if (nextFree) setBookingData((prev) => ({ ...prev, time: nextFree }));
        }
      }
      setCheckingAvailability(false);
    });
  return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [bookingData.date]);

  const handleProceedToPayment = (e: React.FormEvent) => {
  e.preventDefault();
  if (!bookingData.date || !bookingData.name || !bookingData.phone) { setErrorMsg("Please fill all fields."); return; }
  if (bookedTimes.includes(bookingData.time)) { setErrorMsg("That time slot was just booked by someone else. Please pick another slot."); return; }
  setErrorMsg('');
  setStep(2);
};

 const handlePaymentAndBook = async () => {
  if (!user) return;
  setShowConfirmModal(false);
  setIsProcessing(true);
  await new Promise(resolve => setTimeout(resolve, 2000));
  try {
    const { data: inserted, error } = await supabase
      .from('bookings')
      .insert({
        user_id: user.id, service: bookingData.service, date: bookingData.date, time: bookingData.time,
        name: bookingData.name, phone: bookingData.phone, mode: bookingData.mode === 'video' ? 'video' : `in-person - ${bookingData.location}`,
        status: 'Confirmed', payment_status: 'Paid', fee: 3500,
      })
      .select('id')
      .single();
    if (error) {
      if (error.code === '23505') {
        setErrorMsg("Sorry, that slot was just taken by another client. Please go back and choose a different time.");
        setBookedTimes((prev) => [...prev, bookingData.time]);
        setIsProcessing(false);
        return;
      }
      throw error;
    }
    setStep(3);

    if (inserted?.id) {
      supabase.functions
        .invoke('booking-notify', { body: { booking_id: inserted.id } })
        .catch((notifyErr) => console.error('Notification dispatch failed (booking is still confirmed):', notifyErr));
    }
  } catch (error) {
    console.error("Booking error:", error);
    setErrorMsg("Failed to complete booking. Please try again.");
  } finally {
    setIsProcessing(false);
  }
};

  const handleConfirmClick = () => {
    setShowConfirmModal(false);
    setPaymentConfirmed(true);
    setTimeout(() => handlePaymentAndBook(), 300);
  };
if (!user) {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-md mx-auto px-4 sm:px-6 text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Sign in to book a consultation</h1>
        <p className="text-slate-600">Please log in or create a free client account to schedule and pay for your consultation.</p>
      </div>
      <AuthView />
    </div>
  );
}
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-center">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>1</div>
            <div className={`h-1 w-12 rounded ${step >= 2 ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>2</div>
            <div className={`h-1 w-12 rounded ${step >= 3 ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>3</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {step === 1 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Schedule a Consultation</h2>
              <p className="text-slate-600 mb-8">Consultation details are available to registered clients.</p>
              {errorMsg && <div className="mb-4 text-red-600 text-sm font-medium">{errorMsg}</div>}
              <form onSubmit={handleProceedToPayment} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Matter Category</label>
                    <select value={bookingData.service} onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none">
                      <option value="RERA">RERA & Real Estate</option>
                      <option value="Matrimonial">Matrimonial & Family</option>
                      <option value="Consumer">Consumer Protection</option>
                      <option value="Commercial">Commercial Dispute</option>
                      <option value="Criminal">Criminal Case</option>
                      <option value="Property">Property Related Dispute</option>
                      <option value="Railway">Railway Claim</option>
                      <option value="ArmedForce">Armed Force</option>
                      <option value="General">General Advisory</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Consultation Mode</label>
                    <div className="flex space-x-4">
                      <label className={`flex-1 border rounded-md p-3 flex items-center justify-center cursor-pointer transition-colors ${bookingData.mode === 'video' ? 'border-slate-900 bg-slate-50 font-medium' : 'border-slate-200 text-slate-600'}`}>
                        <input type="radio" name="mode" value="video" className="hidden" checked={bookingData.mode === 'video'} onChange={() => setBookingData({ ...bookingData, mode: 'video' })} />
                        Video Call
                      </label>
                      <label className={`flex-1 border rounded-md p-3 flex items-center justify-center cursor-pointer transition-colors ${bookingData.mode === 'in-person' ? 'border-slate-900 bg-slate-50 font-medium' : 'border-slate-200 text-slate-600'}`}>
                        <input type="radio" name="mode" value="in-person" className="hidden" checked={bookingData.mode === 'in-person'} onChange={() => setBookingData({ ...bookingData, mode: 'in-person' })} />
                          In-Chamber
                      </label>
                    </div>
                  </div>
                </div>
                {bookingData.mode === 'in-person' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Meeting Location <span className="text-red-500">*</span></label>
                    <select
                      value={bookingData.location}
                      onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 bg-white focus:ring-2 focus:ring-slate-900 outline-none"
                    >
                      <option value="Primary Office Address">Primary Office Address - LE/A 603, Luxuria Estate, Sector 6, Aditya World City, Ghaziabad 201002</option>
                      <option value="Patiala House Court Chamber">Patiala House Court Chamber - Chamber 160, Patiala House Court, New Delhi 110001</option>
                      <option value="Ghaziabad Civil Court Chamber">Ghaziabad Civil Court Chamber - E-88, Collectorate Compound, Civil Court, Raj Nagar, Ghaziabad 201001</option>
                    </select>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Select Date</label>
                    <input
                      type="date"
                      required
                      value={bookingData.date}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      min={getMinDate()}
                      max={getMaxDate()}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none"
                    />
                  </div>
                  <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Select Time</label>
                  <select value={bookingData.time} onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none">
                  <option value="10:00" disabled={bookedTimes.includes('10:00')}>10:00 AM{bookedTimes.includes('10:00') ? ' (Booked)' : ''}</option>
                  <option value="11:30" disabled={bookedTimes.includes('11:30')}>11:30 AM{bookedTimes.includes('11:30') ? ' (Booked)' : ''}</option>
                  <option value="14:00" disabled={bookedTimes.includes('14:00')}>02:00 PM{bookedTimes.includes('14:00') ? ' (Booked)' : ''}</option>
                  <option value="16:00" disabled={bookedTimes.includes('16:00')}>04:00 PM{bookedTimes.includes('16:00') ? ' (Booked)' : ''}</option>
                 <option value="17:30" disabled={bookedTimes.includes('17:30')}>05:30 PM{bookedTimes.includes('17:30') ? ' (Booked)' : ''}</option>
                 </select>
                 {checkingAvailability && (
                    <p className="text-xs text-slate-400 mt-1">Checking availability...</p>
                     )}
                  {!checkingAvailability && bookingData.date && bookedTimes.length === ALL_TIME_SLOTS.length && (
                   <p className="text-xs text-red-600 mt-1">All slots on this date are booked. Please choose another date.</p>
                    )}
                 </div>
                </div>
                <div className="border-t border-slate-200 pt-6 mt-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Your Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" required placeholder="Full Name" value={bookingData.name} onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none" />
                    <input type="tel" required placeholder="Mobile Number" value={bookingData.phone} onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })} className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 outline-none" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white font-medium py-4 rounded-md hover:bg-slate-800 transition-colors mt-6">Proceed to Payment</button>
              </form>
            </div>
          )}
          {step === 2 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Complete Payment</h2>
              {paymentConfirmed && isProcessing && (
                <div className="mb-6 bg-green-50 text-green-800 border border-green-200 rounded-lg p-4 flex items-center">
                  <CheckCircle size={20} className="mr-3 text-green-500 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Payment confirmation received</p>
                    <p className="text-sm text-green-700">Verifying your booking. Please wait while we process your consultation...</p>
                  </div>
                </div>
              )}
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mb-8">
                <div className="flex justify-between mb-4 pb-4 border-b border-slate-200">
                  <span className="text-slate-600">Consultation ({bookingData.mode})</span>
                  <span className="font-semibold">the stated consultation amount</span>
                </div>
                <div className="flex justify-between text-sm text-slate-500 mb-2"><span>Date</span><span>{new Date(bookingData.date).toLocaleDateString('en-IN')}</span></div>
                <div className="flex justify-between text-sm text-slate-500"><span>Time</span><span>{bookingData.time}</span></div>
              </div>
              {errorMsg && <div className="mb-4 text-red-600 text-sm font-medium">{errorMsg}</div>}
              <div className="border border-slate-200 rounded-lg p-8 mb-8 bg-white text-center">
                <h3 className="font-semibold text-slate-900 mb-2">Pay via UPI</h3>
                <p className="text-sm text-slate-500 mb-6">Scan the QR code below or send payment to the UPI ID shown.</p>
                <div className="flex justify-center mb-6">
                  <div className="w-48 h-48 bg-white border-2 border-slate-200 rounded-xl p-3 shadow-sm">
                    <img
                      src="/upi-qr-code.png"
                      alt="UPI QR Code for Bhardwaj & Singh Associates consultation payment to 8527200481@yescred"
                      className="w-full h-full object-contain"
                      loading="lazy"
                      decoding="async"
                      width="192"
                      height="192"
                    />
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4 inline-block">
                  <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-medium">UPI ID</p>
                  <p className="text-lg font-bold text-slate-900 tracking-wide">8527200481@yescred</p>
                </div>
                <p className="text-xs text-slate-400 mt-4">Amount: the stated consultation amount</p>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Transaction ID / Reference Number (Optional)</label>
                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="Enter your UPI transaction ID or reference number"
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                />
              </div>
              <div className="flex space-x-4">
                <button onClick={() => setStep(1)} disabled={isProcessing} className="w-1/3 bg-slate-100 text-slate-700 font-medium py-4 rounded-md hover:bg-slate-200 transition-colors disabled:opacity-50">Back</button>
                <button onClick={() => setShowConfirmModal(true)} disabled={isProcessing} className="w-2/3 bg-slate-900 text-white font-medium py-4 rounded-md hover:bg-slate-800 transition-colors flex justify-center items-center disabled:opacity-80">
                  I Have Paid
                </button>
              </div>

              {showConfirmModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Confirm Payment</h3>
                    <p className="text-slate-600 mb-6">Please confirm that you have completed the transaction of <strong>the stated consultation amount</strong> to <strong>8527200481@yescred</strong>.</p>
                    {transactionId && (
                      <p className="text-sm text-slate-500 mb-4">Transaction Reference: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{transactionId}</span></p>
                    )}
                    <div className="flex space-x-4">
                      <button
                        onClick={() => setShowConfirmModal(false)}
                        className="flex-1 bg-slate-100 text-slate-700 font-medium py-3 rounded-md hover:bg-slate-200 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleConfirmClick}
                        className="flex-1 bg-slate-900 text-white font-medium py-3 rounded-md hover:bg-slate-800 transition-colors"
                      >
                        Yes, Confirm
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          {step === 3 && (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Payment Confirmed!</h2>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Booking Confirmed</h3>
              <p className="text-slate-600 mb-2 max-w-md mx-auto">
                Your consultation for <strong>{new Date(bookingData.date).toLocaleDateString('en-IN')}</strong> at <strong>{bookingData.time}</strong> has been successfully scheduled.
              </p>
              {transactionId && (
                <p className="text-sm text-slate-500 mb-4">Transaction Reference: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{transactionId}</span></p>
              )}
              <p className="text-slate-500 text-sm mb-8">Details have been saved to your client portal.</p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button onClick={() => navigateTo('dashboard')} className="bg-slate-900 text-white px-8 py-3 rounded-md font-medium hover:bg-slate-800 transition-colors">Return to website</button>
                <button onClick={() => navigateTo('home')} className="bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-md font-medium hover:bg-slate-50 transition-colors">Return Home</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface Booking {
  id: string;
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  mode: string;
  status: string;
  payment_status: string;
  fee: number;
  created_at: string;
}

function AuthView() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  const resetFields = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const friendlyAuthError = (err: any): string => {
    const raw = (err?.message || '').toLowerCase();
    if (raw.includes('email not confirmed')) {
      return 'Your email address has not been confirmed yet. Please check your inbox (and spam folder) for the confirmation link, or click "Resend confirmation email" below.';
    }
    if (raw.includes('invalid login credentials')) {
      return 'Incorrect email or password. If you signed up recently, make sure you have confirmed your email first.';
    }
    if (raw.includes('user already registered') || raw.includes('already registered')) {
      return 'An account with this email already exists. Please sign in instead.';
    }
    if (raw.includes('password') && raw.includes('6')) {
      return 'Password must be at least 6 characters long.';
    }
    return err?.message || 'Authentication failed. Please try again.';
  };

  const handleResendConfirmation = async () => {
    if (!email) {
      setError('Enter your email above first, then click resend.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { error: resendError } = await supabase.auth.resend({ type: 'signup', email });
      if (resendError) throw resendError;
      setSuccess('Confirmation email resent. Please check your inbox.');
      setNeedsConfirmation(false);
    } catch (err: any) {
      setError(friendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!resetEmail.trim()) {
      setResetMessage('Please enter your email address.');
      return;
    }
    setResetLoading(true);
    setResetMessage('');
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail.trim(), {
        redirectTo: `${window.location.origin}/dashboard`,
      });
      if (error) throw error;
      setResetMessage('Check your email for a password reset link.');
    } catch (err: any) {
      setResetMessage(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setResetLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setNeedsConfirmation(false);
    setLoading(true);

    try {
      if (isSignUp) {
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        if (!fullName.trim() || !phone.trim()) {
          setError('Please enter your full name and mobile number.');
          setLoading(false);
          return;
        }
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName.trim(), phone: phone.trim() },
          },
        });
        if (signUpError) throw signUpError;

        if (signUpData.user && !signUpData.session) {
          setSuccess('Account created! Please check your email for a confirmation link before signing in.');
          setNeedsConfirmation(true);
        } else {
          setSuccess('Account created successfully! You are now signed in.');
        }
        setPassword('');
        setConfirmPassword('');
        setIsSignUp(false);
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        resetFields();
      }
    } catch (err: any) {
      const raw = (err?.message || '').toLowerCase();
      if (raw.includes('email not confirmed')) {
        setNeedsConfirmation(true);
      }
      setError(friendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow flex items-center justify-center">
      <div className="w-full max-w-md px-4 sm:px-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Scale className="w-10 h-10 text-slate-900" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {isSignUp ? 'Create Account' : 'Client Login'}
            </h1>
            <p className="text-sm text-slate-500">
              {isSignUp ? 'Sign up to access your secure portal' : 'Log in to your client portal'}
            </p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 text-red-800 border border-red-200 rounded-md p-4 text-sm">
              <p>{error}</p>
              {needsConfirmation && (
                <button
                  type="button"
                  onClick={handleResendConfirmation}
                  disabled={loading}
                  className="mt-2 font-medium underline hover:no-underline disabled:opacity-50"
                >
                  Resend confirmation email
                </button>
              )}
            </div>
          )}

          {success && (
            <div className="mb-6 bg-green-50 text-green-800 border border-green-200 rounded-md p-4 text-sm flex items-start">
              <CheckCircle size={18} className="mr-2 mt-0.5 flex-shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {isSignUp && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                    placeholder="+91 90000 00000"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                placeholder="••••••••"
              />
              {!isSignUp && (
                <div className="text-right mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPassword(!showForgotPassword);
                      setResetMessage('');
                      setResetEmail(email);
                    }}
                    className="text-sm text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}
              {showForgotPassword && !isSignUp && (
                <div className="mt-3 p-4 bg-slate-50 border border-slate-200 rounded-md">
                  <p className="text-sm text-slate-600 mb-3">Enter your email and we'll send you a reset link.</p>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors mb-3"
                  />
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    disabled={resetLoading}
                    className="w-full bg-slate-900 text-white text-sm font-medium py-2.5 rounded-md hover:bg-slate-800 transition-colors disabled:bg-slate-400"
                  >
                    {resetLoading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                  {resetMessage && (
                    <p className="text-sm text-slate-600 mt-3">{resetMessage}</p>
                  )}
                </div>
              )}
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white font-medium py-3 rounded-md hover:bg-slate-800 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed mt-6"
            >
              {loading ? (
                <span className="inline-flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError('');
                  setSuccess('');
                  setNeedsConfirmation(false);
                  resetFields();
                }}
                className="text-slate-900 font-medium hover:underline"
              >
                {isSignUp ? 'Sign in' : 'Create one'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const BLOG_POSTS: BlogPost[] = [
  ...LENDING_BLOG_POSTS,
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

function BlogView() {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Legal Insights & Analysis</h1>
          <p className="text-lg text-slate-600 max-w-2xl">Articles providing general information on RERA, matrimonial law, consumer protection, and commercial litigation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-500">{post.readTime}</span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
                  {post.title}
                </h2>

                <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-4">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-full px-2 py-0.5">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-xs text-slate-500 block">{post.date}</span>
                    <span className="text-xs text-slate-400">{post.author}</span>
                  </div>
                  <Link to={`/blog/${post.id}`} className="inline-flex items-center px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded hover:bg-slate-800 transition-colors">
                    Read Article <ChevronRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Old post ids that were renamed when the blog content was expanded/merged.
// Keeps old bookmarks/links working by redirecting to the current post id.

// Old post ids that were renamed when the blog content was expanded/merged.
// Keeps old bookmarks/links working by redirecting to the current post id.
const BLOG_POST_ID_ALIASES: Record<string, string> = {
  'rera-builder-agreement': 'rera-homebuyer-remedies',
  'mutual-consent-divorce': 'mutual-consent-divorce-speedy-process',
  'contract-drafting-small-business': 'contract-drafting-commercial-safety',
};

function BlogPostView() {
  const { id } = useParams<{ id: string }>();

  if (id && BLOG_POST_ID_ALIASES[id]) {
    return <Navigate to={`/blog/${BLOG_POST_ID_ALIASES[id]}`} replace />;
  }

  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {console.warn(`Blog post with id "${id}" not found.`);
    return (
      <div className="py-20 bg-slate-50 flex-grow flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Article Not Found</h1>
          <p className="text-slate-600 mb-6">The article you are looking for does not exist.</p>
          <Link to="/blog" className="inline-flex items-center px-6 py-3 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 transition-colors">
            <ArrowLeft size={18} className="mr-2" /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const detailedPost = DETAILED_BLOG_POSTS.find((entry) => entry.id === post.id);
  const paragraphs = detailedPost?.content ?? post.content;

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900 font-medium mb-8 transition-colors">
          <ArrowLeft size={16} className="mr-1" /> Back to Blog
        </Link>

        <article>
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">{post.title}</h1>
            <div className="flex items-center text-sm text-slate-500 space-x-4">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12">
            <div className="prose prose-slate prose-lg max-w-none">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-slate-700 leading-relaxed mb-6 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
            {!!post.sources?.length && (
              <section className="mt-8 border-t border-slate-200 pt-5" aria-labelledby="blog-sources">
                <h2 id="blog-sources" className="font-semibold text-slate-900">Official sources</h2>
                <ul className="mt-2 space-y-2 text-sm">
                  {post.sources.map(source => (
                    <li key={source.url}>
                      <a href={source.url} className="text-slate-700 underline hover:text-slate-950">{source.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200 text-center">
            <p className="text-slate-600 mb-4">For information about this topic, contact the chambers.</p>
            <Link to="/dashboard" className="inline-flex items-center px-6 py-3 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 transition-colors">
              Continue <ChevronRight size={18} className="ml-2" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

function DashboardView({ user }: { user: User | null }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    const fetchBookings = async () => {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (error) { console.error("Error fetching bookings:", error); }
      else { setBookings(data ?? []); }
      setLoading(false);
    };
    fetchBookings();
  }, [user]);

  if (!user) {
    return <AuthView />;
  }

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Secure Client Portal</h1>
            <p className="text-slate-600">Manage your appointments and case documents securely.</p>
            <p className="text-sm text-slate-500 mt-2">Logged in as: <span className="font-medium text-slate-900">{user.email}</span></p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="text-sm text-slate-500">
              Client ID: <span className="font-mono bg-slate-200 px-2 py-1 rounded">{user.id.slice(0, 8)}...</span>
            </div>
            <button
              onClick={() => supabase.auth.signOut()}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-4 py-2 rounded-md transition-colors text-sm"
            >
              Sign Out
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="border-b border-slate-200 px-6 py-4 bg-slate-50">
            <h2 className="font-semibold text-slate-900 flex items-center">
              <Calendar size={18} className="mr-2 text-slate-600" />
              Your Appointments
            </h2>
          </div>
          <div className="p-0">
            {loading ? (
              <div className="p-12 text-center text-slate-500">Loading your secure data...</div>
            ) : bookings.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar size={24} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">No active appointments</h3>
                <p className="text-slate-500">You haven't scheduled any consultations yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4 font-medium">Date & Time</th>
                      <th className="px-6 py-4 font-medium">Matter</th>
                      <th className="px-6 py-4 font-medium">Mode</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-slate-900">{new Date(booking.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                          <div className="text-sm text-slate-500">{booking.time}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-slate-900">{booking.service}</div>
                          <div className="text-xs text-slate-500">{booking.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-800 capitalize">{booking.mode}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-800">{booking.status}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900">View Details</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden opacity-75">
          <div className="border-b border-slate-200 px-6 py-4 bg-slate-50 flex justify-between items-center">
            <h2 className="font-semibold text-slate-900 flex items-center">
              <Briefcase size={18} className="mr-2 text-slate-600" />
              Case Documents (Coming Soon)
            </h2>
            <span className="text-xs font-medium px-2 py-1 bg-slate-200 text-slate-600 rounded">Locked</span>
          </div>
          <div className="p-8 text-center">
            <p className="text-sm text-slate-500">Secure document sharing will be enabled once a formal Vakalatnama (Power of Attorney) is signed and your case is active.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TermsView() {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-slate-500 mb-10">Last updated: May 4, 2026</p>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. Acceptance of Terms</h2>
            <p className="text-slate-600 leading-relaxed">By accessing or using this website (the "Site"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site. These Terms constitute a legally binding agreement between you and Bhardwaj & Singh Associates ("the Advocate," "we," or "us").</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Bar Council of India Disclaimer</h2>
            <p className="text-slate-600 leading-relaxed">In compliance with the rules and regulations of the Bar Council of India, this website does not constitute solicitation, advertisement, or inducement of any kind. The contents of this Site are intended solely for informational purposes and must not be construed as legal advice or opinion. The Advocate and this firm do not warrant or assume any liability for the accuracy, completeness, or timeliness of any information provided herein. No advocate-client relationship is formed by the use of this Site or by any communication through it. Users are advised to seek independent legal counsel before acting on any information contained on this Site.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. No Legal Advice</h2>
            <p className="text-slate-600 leading-relaxed">The information provided on this Site, including but not limited to articles, blog posts, practice area descriptions, and responses to inquiries, does not constitute formal legal advice. The content is for general informational purposes only and should not be relied upon as a substitute for professional legal counsel tailored to your specific circumstances. The Advocate disclaims all liability arising from any reliance placed on the content of this Site.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">4. Client Arrangements</h2>
            <p className="text-slate-600 leading-relaxed">Any engagement, consultation, payment, or other client arrangement is subject to the applicable terms agreed separately with the chambers. This website does not publish such arrangements.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Intellectual Property</h2>
            <p className="text-slate-600 leading-relaxed">All content on this Site, including text, graphics, logos, and design elements, is the property of Bhardwaj & Singh Associates and is protected by applicable intellectual property laws. Reproduction, distribution, or modification of any content without prior written consent is prohibited.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Limitation of Liability</h2>
            <p className="text-slate-600 leading-relaxed">To the fullest extent permitted by law, the Advocate shall not be liable for any direct, indirect, incidental, consequential, or special damages arising from the use of this Site or reliance on any information contained herein. This includes, without limitation, damages for loss of profits, data, or other intangible losses.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">7. Governing Law and Jurisdiction</h2>
            <p className="text-slate-600 leading-relaxed">These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts at Delhi, India.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">8. Amendments</h2>
            <p className="text-slate-600 leading-relaxed">The Advocate reserves the right to modify these Terms at any time. Continued use of the Site following any changes constitutes acceptance of the revised Terms. Users are encouraged to review these Terms periodically.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">9. Contact</h2>
            <p className="text-slate-600 leading-relaxed">For any questions regarding these Terms, please contact us at bhardwajandsinghassociates@gmail.com<br />adv.mohit.bhardwaj1@gmail.com.</p>
          </section>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">
            <ArrowLeft size={16} className="mr-1" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function PrivacyView() {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-10">Last updated: May 4, 2026</p>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. Introduction</h2>
            <p className="text-slate-600 leading-relaxed">Bhardwaj & Singh Associates ("we," "us," or "the Advocate") is committed to protecting the privacy and confidentiality of all individuals who interact with this website. This Privacy Policy explains how we collect, use, store, and protect your personal information when you visit our Site or engage our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Legal Privilege and Confidentiality</h2>
            <p className="text-slate-600 leading-relaxed">All client inquiry data submitted through this Site, including contact form submissions, consultation requests, and any information shared regarding legal matters, is kept strictly confidential under the protections of attorney-client privilege and applicable Indian law. We do not disclose, sell, or share any client inquiry data with third parties except as required by law or with the client's explicit written consent.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">3.1 Information You Provide</h3>
            <p className="text-slate-600 leading-relaxed mb-3">When you book a consultation appointment through our Site, we collect the following information:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1 mb-4 ml-4">
              <li>Full name</li>
              <li>Email address</li>
              <li>Mobile phone number</li>
              <li>Selected service category (e.g., RERA, Matrimonial, Consumer, Commercial)</li>
              <li>Preferred consultation date and time</li>
              <li>Consultation mode (video call or in-chamber)</li>
              <li>Transaction ID or reference number (if provided)</li>
            </ul>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">3.2 Contact Form Submissions</h3>
            <p className="text-slate-600 leading-relaxed mb-3">When you submit a message through our contact form, we collect your name, email, phone number, and the content of your message.</p>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">3.3 Automatically Collected Information</h3>
            <p className="text-slate-600 leading-relaxed">When you visit our Site, we may automatically collect certain technical information, including your IP address, browser type, device type, and pages visited. This data is used solely for analytics and improving the Site experience.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">4. How We Use Your Information</h2>
            <p className="text-slate-600 leading-relaxed">We use the information we collect to:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1 ml-4 mt-2">
              <li>Process and confirm consultation bookings</li>
              <li>Respond to inquiries and messages submitted through the contact form</li>
              <li>Communicate appointment details, reminders, and updates</li>
              <li>Maintain records for legitimate legal practice management purposes</li>
              <li>Improve the functionality and content of this Site</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Payment Data Security</h2>
            <p className="text-slate-600 leading-relaxed">Consultation payments are processed via UPI (Unified Payments Interface). We do not collect, store, or have access to your bank account details, card numbers, or UPI PINs. All payment transactions are processed directly through your bank's UPI infrastructure, which employs industry-standard encryption and security protocols. The only payment-related data we retain is the optional transaction reference number you may choose to provide, and the payment status (Paid/Pending) associated with your booking.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Data Storage and Retention</h2>
            <p className="text-slate-600 leading-relaxed">Your data is stored securely using Supabase, a platform that provides encrypted data storage and row-level security policies to ensure that only authorized personnel can access your information. Booking and inquiry records are retained for the duration necessary to fulfill the purposes described in this Policy and as required by applicable legal and regulatory obligations.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">7. Your Rights</h2>
            <p className="text-slate-600 leading-relaxed">You have the right to request access to, correction of, or deletion of your personal data held by us, subject to applicable legal and regulatory requirements. To exercise these rights, please contact us at the email address provided below.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">8. Third-Party Services</h2>
            <p className="text-slate-600 leading-relaxed">Our Site uses Supabase for data storage and authentication. These third-party service providers operate under their own privacy policies and are contractually obligated to protect your data. We do not share your personal information with any other third parties for marketing or commercial purposes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">9. Data Protection Contact</h2>
            <p className="text-slate-600 leading-relaxed">For any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal data, please contact us at:</p>
            <div className="mt-3 bg-slate-50 rounded-lg p-4 border border-slate-200">
              <p className="text-slate-900 font-medium">Bhardwaj & Singh Associates</p>
              <p className="text-slate-600">Email: <a href="mailto:bhardwajandsinghassociates@gmail.com" className="text-blue-700 hover:underline">bhardwajandsinghassociates@gmail.com<br />adv.mohit.bhardwaj1@gmail.com</a></p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">10. Changes to This Policy</h2>
            <p className="text-slate-600 leading-relaxed">We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. Continued use of the Site following any changes constitutes acceptance of the revised Policy.</p>
          </section>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">
            <ArrowLeft size={16} className="mr-1" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

//type CaseCategory = 'Civil' | 'Criminal' | 'Corporate' | 'RERA';

const CASE_STUDIES = [
  {
    id: 1,
    category: 'RERA',
    title: 'Delayed possession proceedings for homebuyers',
    challenge: 'The matter concerned delayed possession claims and correspondence regarding handover and instalment demands.',
    approach: 'Filed a consolidated complaint before the UP RERA Authority on behalf of all 12 buyers. Presented detailed evidence of construction delays, financial statements showing fund diversion, and correspondence demonstrating the builder\'s bad faith. Sought both possession and compensation for the delay period.',
    resolution: 'The matter concerned possession, compensation, interest, and execution remedies under the applicable RERA provisions.',
    icon: Landmark,
  },
  {
    id: 2,
    category: 'Matrimonial',
    title: 'Complex Custody and Maintenance Resolution',
    challenge: 'A mother of two minor children sought divorce on grounds of cruelty while simultaneously facing counter-allegations. The husband had filed for custody, claiming the mother was unfit, and was offering minimal maintenance far below the family\'s standard of living.',
    approach: 'Built a comprehensive case documenting the husband\'s financial capacity through salary slips, property records, and lifestyle evidence. Engaged a child psychologist\'s report supporting the mother\'s fitness. Negotiated firmly through mediation while preparing for contested hearings on both custody and maintenance.',
    resolution: 'The matter concerned custody, visitation, maintenance, and consent terms placed before the family court.',
    icon: Users,
  },
  {
    id: 3,
    category: 'Consumer',
    title: 'Medical negligence proceedings before a consumer commission',
    challenge: 'A patient suffered permanent partial disability due to a surgical error. The hospital denied negligence, claiming the complication was a known risk. The patient had no prior legal experience and limited financial resources to pursue a complex medical case.',
    approach: 'Obtained independent medical opinions from two specialists confirming the deviation from standard care protocols. Filed a complaint before the District Consumer Disputes Redressal Commission with comprehensive medical records, expert testimony, and documentation of the patient\'s diminished earning capacity.',
    resolution: 'The matter concerned medical records, expert evidence, deficiency in service, and reliefs available under consumer law.',
    icon: Award,
  },
  {
    id: 4,
    category: 'Commercial',
    title: 'Commercial contract and unpaid-dues proceedings',
    challenge: 'A small manufacturing firm had supplied goods worth Rs. 22 lakhs to a larger corporate buyer who refused payment, citing alleged quality issues. The SME was facing a cash flow crisis and potential closure. The buyer had significantly more legal resources.',
    approach: 'Filed a summary suit under Order 37 of the CPC for prompt recovery, bypassing the lengthy ordinary suit process. Presented irrefutable delivery receipts, quality inspection certificates, and email correspondence proving the buyer had accepted and used the goods without raising quality concerns for months.',
    resolution: 'The matter concerned contractual documents, delivery records, summary procedure, interest, and costs under applicable law.',
    icon: Briefcase,
  },
];

function CaseStudiesView() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categoryColors: Record<string, { text: string; bg: string; border: string }> = {
    RERA: { text: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
    Matrimonial: { text: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
    Consumer: { text: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    Commercial: { text: 'text-slate-700', bg: 'bg-slate-50', border: 'border-slate-200' },
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"></h1>
          <div className="w-16 h-1 bg-blue-700 mx-auto rounded mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            General descriptions of legal issues and procedural work. These examples are informational only and do not describe client results or create any expectation of an outcome.
          </p>
        </div>

        <div className="space-y-6">
          {CASE_STUDIES.map((cs) => {
            const colors = categoryColors[cs.category] || categoryColors.Commercial;
            const Icon = cs.icon;
            const isExpanded = expandedId === cs.id;

            return (
              <div key={cs.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-shadow hover:shadow-md">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : cs.id)}
                  className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${colors.bg} ${colors.text}`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full uppercase tracking-wide ${colors.bg} ${colors.text} ${colors.border} border`}>
                          {cs.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">{cs.title}</h2>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-slate-400 flex-shrink-0 mt-1 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-6 md:px-8 pb-8 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ml-0 md:ml-16">
                      <div className="bg-red-50 rounded-lg p-5 border border-red-100">
                        <h3 className="font-bold text-red-800 mb-2 flex items-center text-sm uppercase tracking-wider">
                          <Shield size={16} className="mr-2" /> Challenge
                        </h3>
                        <p className="text-slate-700 text-sm leading-relaxed">{cs.challenge}</p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-5 border border-blue-100">
                        <h3 className="font-bold text-blue-800 mb-2 flex items-center text-sm uppercase tracking-wider">
                          <BookOpen size={16} className="mr-2" /> Approach
                        </h3>
                        <p className="text-slate-700 text-sm leading-relaxed">{cs.approach}</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-5 border border-green-100">
                        <h3 className="font-bold text-green-800 mb-2 flex items-center text-sm uppercase tracking-wider">
                          <CheckCircle size={16} className="mr-2" /> Resolution
                        </h3>
                        <p className="text-slate-700 text-sm leading-relaxed">{cs.resolution}</p>
                      </div>
                    </div>
                    <div className="mt-6 ml-0 md:ml-16">
                      <Link
                        to="/dashboard"
                        className="inline-flex items-center text-sm font-medium text-slate-900 hover:text-blue-700 transition-colors border-b-2 border-transparent hover:border-blue-700 pb-0.5"
                      >
                        View the relevant area of practice <ChevronRight size={16} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center bg-white rounded-xl shadow-sm border border-slate-200 p-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Legal Matter Information</h2>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto">Review the listed areas of practice and contact the chambers using the details provided for factual enquiries.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/dashboard" className="bg-slate-900 text-white px-8 py-4 rounded font-semibold text-lg transition-colors flex items-center justify-center shadow-lg hover:bg-slate-800">
              View Appointment Information <Calendar size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
