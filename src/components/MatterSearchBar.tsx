import { useState, useMemo } from 'react';
import { Search, X, ChevronRight, Scale, ShieldAlert, Sparkles } from 'lucide-react';
import { PRACTICE_AREAS, GENERAL_ADVISORY_SERVICE } from '../data/practiceAreas';
import { PracticeArea } from '../types';

interface MatterSearchBarProps {
  onSelectPractice?: (practice: PracticeArea) => void;
  selectedId?: string;
  className?: string;
  showDropdown?: boolean;
}

export function MatterSearchBar({
  onSelectPractice,
  selectedId,
  className = '',
  showDropdown = true
}: MatterSearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const filteredPractices = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return PRACTICE_AREAS;

    return PRACTICE_AREAS.filter(area => {
      const titleMatch = area.title.toLowerCase().includes(term);
      const descMatch = area.description.toLowerCase().includes(term);
      const statuteMatch = area.statutoryReference.toLowerCase().includes(term);
      const keywordMatch = area.keywords.some(k => k.toLowerCase().includes(term));
      const detailsMatch = area.details.some(d => d.toLowerCase().includes(term));
      return titleMatch || descMatch || statuteMatch || keywordMatch || detailsMatch;
    });
  }, [searchTerm]);

  const hasNoResults = searchTerm.trim().length > 0 && filteredPractices.length === 0;

  const handleSelect = (practice: PracticeArea) => {
    if (onSelectPractice) {
      onSelectPractice(practice);
    }
    setSearchTerm('');
    setIsFocused(false);
  };

  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search size={18} className="text-amber-600/80" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Search legal matter (e.g. cheque bounce, CAT, deed drafting, divorce, high court)..."
          className="w-full pl-10 pr-10 py-3 bg-white border border-slate-300/90 rounded-xl text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-slate-900 shadow-xs transition-all"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {showDropdown && isFocused && (
        <div
          className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto divide-y divide-slate-100 animate-fadeIn"
          onMouseDown={(e) => e.preventDefault()} // prevent blur before click
        >
          {hasNoResults ? (
            <div className="p-5 text-left bg-slate-50/90">
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 border border-amber-200/80 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Scale size={20} className="stroke-[2.2]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 px-2.5 py-0.5 rounded-full border border-amber-200">
                      Recommended Next Step
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-950 text-base mt-1.5 font-display">General Legal Advisory</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    No specific category directly matched <span className="font-semibold text-slate-900">"{searchTerm}"</span>. Our senior advocates provide comprehensive cross-statute evaluations under General Advisory.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelect(GENERAL_ADVISORY_SERVICE)}
                    className="mt-3.5 inline-flex items-center text-xs font-semibold bg-slate-950 text-white hover:text-amber-300 px-4 py-2 rounded-lg hover:bg-slate-900 transition-colors shadow-xs border border-slate-800"
                  >
                    Select General Advisory <ChevronRight size={14} className="ml-1 text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="px-4 py-2.5 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex justify-between items-center border-b border-slate-100">
                <span>{filteredPractices.length} Practice Categories</span>
                {searchTerm && <span className="text-slate-400 lowercase font-normal">Filtered by "{searchTerm}"</span>}
              </div>
              {filteredPractices.map((practice) => {
                const isSelected = selectedId === practice.id;
                return (
                  <button
                    key={practice.id}
                    type="button"
                    onClick={() => handleSelect(practice)}
                    className={`w-full text-left p-3.5 hover:bg-slate-50 flex items-start justify-between transition-colors ${
                      isSelected ? 'bg-amber-50/70 border-l-4 border-amber-600' : ''
                    }`}
                  >
                    <div className="pr-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-sm text-slate-900">{practice.title}</span>
                        {practice.badge && (
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {practice.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1 font-mono">{practice.statutoryReference}</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-400 flex-shrink-0 mt-1" />
                  </button>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
}
