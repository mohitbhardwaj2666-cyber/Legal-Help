import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Calendar, Menu, X, Globe, Search } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { SeoModal } from './SeoModal';
import { ClientUser } from '../types';

interface NavbarProps {
  user: ClientUser | null;
}

export function Navbar({ user }: NavbarProps) {
  const { t, toggleLang } = useI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSeoOpen, setIsSeoOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/case-studies', label: t('nav.caseStudies') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contact', label: t('nav.contact') },
  ];

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 shadow-xs transition-all">
        {/* Top Mini Bar for SEO & Jurisdictions */}
        <div className="bg-slate-950 text-slate-300 text-[11px] px-4 sm:px-6 py-1.5 hidden md:flex justify-between items-center border-b border-slate-800/80 tracking-wide">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-slate-300 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-2 animate-pulse"></span>
              Advocates on Record & Counsel practicing at Delhi High Court, District Courts & UP RERA
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400">Chambers: Aditya World City, Ghaziabad</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSeoOpen(true)}
              className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center space-x-1 hover:underline cursor-pointer font-medium"
            >
              <Search size={12} />
              <span>SEO Audit & Schema</span>
            </button>
            <span className="text-slate-700">|</span>
            <a href="tel:+918527200481" className="hover:text-amber-300 text-slate-300 transition-colors font-mono font-medium">
              +91 8527200481
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center group" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="bg-slate-950 text-amber-400 p-2.5 rounded-xl mr-3 group-hover:bg-slate-900 border border-slate-800 transition-all shadow-xs flex items-center justify-center">
                <Scale size={24} className="stroke-[2.2]" />
              </div>
              <div>
                <span className="font-brand font-bold text-lg sm:text-xl tracking-tight text-slate-950 block leading-tight group-hover:text-amber-950 transition-colors">
                  Bhardwaj & Singh
                </span>
                <span className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase block mt-0.5">
                  Associates • Legal Chambers
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors py-2 border-b-2 tracking-wide ${
                    isActive(item.path)
                      ? 'border-amber-600 text-slate-950 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
                <Link
                  to="/dashboard"
                  className={`text-xs font-semibold uppercase tracking-wider transition-colors px-3 py-2 rounded-lg border ${
                    isActive('/dashboard')
                      ? 'bg-slate-900 text-amber-400 border-slate-900 font-bold'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50 border-slate-200/80'
                  }`}
                >
                  {user ? 'My Portal' : t('nav.portal')}
                </Link>

                <button
                  type="button"
                  onClick={toggleLang}
                  className="flex items-center space-x-1 text-xs font-semibold text-slate-700 hover:text-slate-950 transition-colors border border-slate-200 rounded-lg px-2.5 py-2 hover:bg-slate-50 cursor-pointer"
                  title="Toggle Language"
                >
                  <Globe size={14} className="text-amber-600" />
                  <span>{t('lang.label')}</span>
                </button>

                <Link
                  to="/dashboard"
                  className="bg-slate-950 hover:bg-slate-900 text-white hover:text-amber-300 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-xs hover:shadow-md flex items-center space-x-2 border border-slate-800"
                >
                  <Calendar size={14} className="text-amber-400" />
                  <span>{t('nav.consult')}</span>
                </Link>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                type="button"
                onClick={toggleLang}
                className="flex items-center space-x-1 text-xs font-medium text-slate-700 border border-slate-200 rounded-md px-2 py-1.5"
              >
                <Globe size={13} className="text-amber-600" />
                <span>{t('lang.label')}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-800 hover:text-slate-950 p-2 focus:outline-none"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-fadeIn">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive(item.path)
                    ? 'bg-amber-50 text-amber-900 font-semibold border-l-4 border-amber-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/dashboard"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive('/dashboard')
                  ? 'bg-slate-900 text-amber-400 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {user ? 'My Client Portal' : t('nav.portal')}
            </Link>

            <div className="pt-3">
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-slate-950 text-white px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 shadow-md border border-slate-800"
              >
                <Calendar size={16} className="text-amber-400" />
                <span>{t('nav.consult')} (₹3,500)</span>
              </Link>
            </div>

            <div className="pt-2 flex justify-between items-center text-xs text-slate-500 px-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSeoOpen(true);
                }}
                className="text-amber-700 underline font-medium"
              >
                View SEO Audit & Tags
              </button>
              <a href="tel:+918527200481" className="text-slate-800 font-semibold">
                +91 8527200481
              </a>
            </div>
          </div>
        )}
      </nav>

      <SeoModal isOpen={isSeoOpen} onClose={() => setIsSeoOpen(false)} />
    </>
  );
}
