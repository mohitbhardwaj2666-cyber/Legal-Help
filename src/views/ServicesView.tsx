import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Banknote, Scale, Briefcase, FileText, ShieldCheck, Home, 
  Users, Award, Gavel, Shield, Landmark, TrainFront, Flag, 
  HelpCircle, CheckCircle2, ChevronRight, BookOpen, Calendar, 
  FileCheck2, ListOrdered, Sparkles
} from 'lucide-react';
import { PRACTICE_AREAS, GENERAL_ADVISORY_SERVICE } from '../data/practiceAreas';
import { MatterSearchBar } from '../components/MatterSearchBar';
import { PracticeArea } from '../types';

export function ServicesView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const matterQuery = searchParams.get('matter');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePracticeId, setActivePracticeId] = useState<string | null>(matterQuery || null);

  useEffect(() => {
    if (matterQuery) {
      setActivePracticeId(matterQuery);
      const el = document.getElementById(`practice-${matterQuery}`);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    }
  }, [matterQuery]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Banknote': return <Banknote size={26} />;
      case 'Scale': return <Scale size={26} />;
      case 'Briefcase': return <Briefcase size={26} />;
      case 'FileText': return <FileText size={26} />;
      case 'ShieldCheck': return <ShieldCheck size={26} />;
      case 'Building': return <Landmark size={26} />;
      case 'Home': return <Home size={26} />;
      case 'Users': return <Users size={26} />;
      case 'Award': return <Award size={26} />;
      case 'Gavel': return <Gavel size={26} />;
      case 'Shield': return <Shield size={26} />;
      case 'Landmark': return <Landmark size={26} />;
      case 'TrainFront': return <TrainFront size={26} />;
      case 'Flag': return <Flag size={26} />;
      default: return <HelpCircle size={26} />;
    }
  };

  const handleSelectFromSearch = (practice: PracticeArea) => {
    setActivePracticeId(practice.id);
    setSearchParams({ matter: practice.id });
    const el = document.getElementById(`practice-${practice.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const filteredPractices = selectedCategory === 'all'
    ? PRACTICE_AREAS
    : PRACTICE_AREAS.filter(p => p.category === selectedCategory);

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200/80 px-3 py-1 rounded-full mb-3">
            <span>Practice Directory</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight font-display">
            Practice Areas & Legal Specializations
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Comprehensive litigation, appellate, drafting, and tribunal advisory services across 15 core legal disciplines.
          </p>

          {/* Clean Search Option */}
          <div className="mt-6 max-w-xl mx-auto">
            <MatterSearchBar onSelectPractice={handleSelectFromSearch} selectedId={activePracticeId || undefined} />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'All 15 Practice Areas' },
            { id: 'Litigation', label: 'Litigation & High Court' },
            { id: 'Drafting & Corporate', label: 'Deeds & Corporate Drafting' },
            { id: 'Tribunals & Specialized', label: 'Tribunals (RERA, CAT, AFT, RCT)' },
            { id: 'Family & Civil', label: 'Matrimonial & Property' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-950 text-amber-400 shadow-xs border border-slate-900'
                  : 'bg-white text-slate-600 border border-slate-200/90 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Practice Areas List */}
        <div className="space-y-8">
          {filteredPractices.map((practice) => {
            const isHighlighted = activePracticeId === practice.id;

            return (
              <div
                key={practice.id}
                id={`practice-${practice.id}`}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isHighlighted
                    ? 'ring-2 ring-amber-500/50 border-amber-500 shadow-md'
                    : 'border-slate-200/90 shadow-xs hover:border-slate-300'
                }`}
              >
                <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                  {/* Top Heading */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                    <div className="flex items-start sm:items-center space-x-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-amber-400 flex items-center justify-center flex-shrink-0 shadow-xs">
                        {getIcon(practice.iconName)}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h2 className="text-2xl font-bold text-slate-950 font-display">{practice.title}</h2>
                          {practice.badge && (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/70">
                              {practice.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 font-medium font-mono">
                          {practice.statutoryReference}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={`/booking?service=${practice.id}`}
                      className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white hover:text-amber-300 text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors space-x-1.5 self-start sm:self-auto shadow-xs border border-slate-800"
                    >
                      <Calendar size={14} className="text-amber-400" />
                      <span>Book Consultation</span>
                    </Link>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {practice.description}
                  </p>

                  {/* Bento Breakdown: Scope & Documents */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Key Services Offered */}
                    <div className="bg-slate-50/80 p-6 rounded-2xl border border-slate-200/80 space-y-3">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-slate-950 flex items-center font-display">
                        <BookOpen size={15} className="mr-1.5 text-amber-700" /> Key Scope & Deliverables
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-700">
                        {practice.details.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle2 size={14} className="text-amber-700 mt-0.5 flex-shrink-0" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Procedural Steps & Key Documents */}
                    <div className="bg-slate-50/80 p-6 rounded-2xl border border-slate-200/80 space-y-3">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-slate-950 flex items-center font-display">
                        <FileCheck2 size={15} className="mr-1.5 text-amber-700" /> Essential Documents to Prepare
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-700">
                        {practice.keyDocuments.map((doc, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 flex-shrink-0"></span>
                            <span className="leading-snug">{doc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-slate-200/70">
                        <h5 className="font-bold text-[11px] uppercase tracking-wider text-slate-500 mb-1.5 flex items-center">
                          <ListOrdered size={13} className="mr-1" /> Standard Procedure
                        </h5>
                        <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                          {practice.process.join(' → ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* General Advisory Fallback Card */}
        <div className="bg-slate-950 text-white rounded-2xl p-8 lg:p-10 border border-slate-800 space-y-4 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
          <div className="flex items-center space-x-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="font-bold text-xl font-display">Not Sure Which Category Fits Your Legal Issue?</h3>
              <p className="text-xs text-slate-400">Our senior advocates provide comprehensive cross-statutory evaluation under General Advisory.</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl relative z-10">
            If your dispute touches multiple jurisdictions, involves ongoing police notices, employment contracts with IP covenants, or composite civil-criminal aspects, schedule a General Advisory session. We review all your facts and draft a customized legal strategy.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 relative z-10">
            <Link
              to="/booking?service=general-advisory"
              className="bg-white text-slate-950 hover:bg-amber-50 hover:text-slate-900 px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center justify-center space-x-1.5 shadow-xl border border-amber-100"
            >
              <Calendar size={14} className="text-amber-700" />
              <span>Schedule General Advisory (₹3,500)</span>
            </Link>
            <Link
              to="/contact"
              className="border border-slate-800 text-slate-200 hover:bg-slate-900 px-6 py-3 rounded-xl text-xs font-medium uppercase tracking-wider transition-colors inline-flex items-center justify-center"
            >
              Send Detailed Problem Brief
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
