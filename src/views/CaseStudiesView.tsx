import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, Shield, BookOpen, CheckCircle2, 
  ChevronRight, Calendar, Banknote, Scale, Home, 
  ShieldCheck, Users, Gavel 
} from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';

export function CaseStudiesView() {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Banknote': return <Banknote size={20} />;
      case 'Scale': return <Scale size={20} />;
      case 'Home': return <Home size={20} />;
      case 'ShieldCheck': return <ShieldCheck size={20} />;
      case 'Users': return <Users size={20} />;
      default: return <Gavel size={20} />;
    }
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md mb-3">
            <span>Litigation & Transaction Outcomes</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Case Studies & Legal Precedents
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Anonymized summaries of actual courtroom victories, RERA recoveries, High Court quashing petitions, and corporate negotiations.
          </p>
        </div>

        {/* Case Studies List */}
        <div className="space-y-4">
          {CASE_STUDIES.map((cs) => {
            const isExpanded = expandedId === cs.id;

            return (
              <div
                key={cs.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : cs.id)}
                  className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start space-x-4 flex-1 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                      {getIcon(cs.iconName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-100">
                          {cs.category}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">
                          {cs.forum}
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {cs.title}
                      </h2>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">
                        Statute: {cs.statute}
                      </p>
                    </div>
                  </div>

                  <ChevronDown
                    size={20}
                    className={`text-slate-400 flex-shrink-0 mt-1 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-slate-900' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-slate-100 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Challenge */}
                      <div className="bg-red-50/60 border border-red-200/80 rounded-xl p-4.5 space-y-1.5">
                        <h3 className="font-bold text-xs uppercase tracking-wider text-red-900 flex items-center">
                          <Shield size={14} className="mr-1.5 text-red-700" /> Challenge & Risk
                        </h3>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {cs.challenge}
                        </p>
                      </div>

                      {/* Approach */}
                      <div className="bg-blue-50/60 border border-blue-200/80 rounded-xl p-4.5 space-y-1.5">
                        <h3 className="font-bold text-xs uppercase tracking-wider text-blue-900 flex items-center">
                          <BookOpen size={14} className="mr-1.5 text-blue-700" /> Chambers Strategy
                        </h3>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {cs.approach}
                        </p>
                      </div>

                      {/* Resolution */}
                      <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4.5 space-y-1.5">
                        <h3 className="font-bold text-xs uppercase tracking-wider text-emerald-900 flex items-center">
                          <CheckCircle2 size={14} className="mr-1.5 text-emerald-700" /> Final Outcome
                        </h3>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {cs.resolution}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <Link
                        to={`/booking?service=${cs.category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        className="inline-flex items-center text-xs font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                      >
                        <span>Consult on a similar {cs.category} matter</span>
                        <ChevronRight size={14} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold">Facing a Similar Legal Challenge?</h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Schedule a confidential consultation to review your contracts, return memos, or court notices with our senior counsel.
          </p>
          <div className="pt-2">
            <Link
              to="/booking"
              className="inline-flex items-center space-x-1.5 bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <Calendar size={15} />
              <span>Book Strategy Session (₹3,500)</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
