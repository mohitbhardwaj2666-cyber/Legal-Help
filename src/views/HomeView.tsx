import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Scale, Shield, Award, Briefcase, Users, Home, Gavel, FileText, 
  Banknote, Landmark, TrainFront, Flag, ChevronRight, CheckCircle2, 
  Clock, MapPin, Calendar, Phone, ArrowRight, ShieldCheck, HelpCircle
} from 'lucide-react';
import { PRACTICE_AREAS, GENERAL_ADVISORY_SERVICE } from '../data/practiceAreas';
import { CASE_STUDIES } from '../data/caseStudies';
import { MatterSearchBar } from '../components/MatterSearchBar';
import { PracticeArea } from '../types';

export function HomeView() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Banknote': return <Banknote size={24} />;
      case 'Scale': return <Scale size={24} />;
      case 'Briefcase': return <Briefcase size={24} />;
      case 'FileText': return <FileText size={24} />;
      case 'ShieldCheck': return <ShieldCheck size={24} />;
      case 'Building': return <Landmark size={24} />;
      case 'Home': return <Home size={24} />;
      case 'Users': return <Users size={24} />;
      case 'Award': return <Award size={24} />;
      case 'Gavel': return <Gavel size={24} />;
      case 'Shield': return <Shield size={24} />;
      case 'Landmark': return <Landmark size={24} />;
      case 'TrainFront': return <TrainFront size={24} />;
      case 'Flag': return <Flag size={24} />;
      default: return <HelpCircle size={24} />;
    }
  };

  const handleSearchSelect = (practice: PracticeArea) => {
    navigate(`/services?matter=${practice.id}`);
  };

  const filteredPractices = selectedCategory === 'all' 
    ? PRACTICE_AREAS.slice(0, 8) 
    : PRACTICE_AREAS.filter(p => p.category === selectedCategory).slice(0, 8);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-16 lg:py-24 relative overflow-hidden border-b border-slate-800/90">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#d4af37 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-slate-800/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/95 border border-slate-800 text-xs font-semibold text-amber-400 shadow-sm">
                <Shield size={14} className="text-amber-400" />
                <span className="tracking-wide">Delhi High Court • District Courts • UP RERA • CAT • Tribunals</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] font-display">
                Strategic Counsel.<br />
                <span className="text-amber-200/90 italic font-normal">Decisive Courtroom Results.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
                Bhardwaj & Singh Associates is a premier litigation and corporate advisory practice. We specialize in Cheque Bounce (138 NI Act), High Court Appeals, Real Estate (RERA), Matrimonial Disputes, Service Matters, and Airtight Contract Drafting.
              </p>

              {/* Clean Integrated Matter Search Option */}
              <div className="pt-2 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Search Your Legal Matter or Problem:
                </p>
                <div className="bg-white/95 p-1 rounded-2xl shadow-2xl border border-slate-800/40">
                  <MatterSearchBar onSelectPractice={handleSearchSelect} />
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  Instant search across all 15 practice areas. If no specific match is found, our <Link to="/services?matter=general-advisory" className="text-amber-400 underline hover:text-amber-300 font-medium">General Legal Advisory</Link> is automatically recommended.
                </p>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/booking"
                  className="bg-white text-slate-950 hover:bg-amber-50 hover:text-slate-900 px-7 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center space-x-2 border border-amber-100"
                >
                  <Calendar size={16} className="text-amber-700" />
                  <span>Book Consultation (₹3,500)</span>
                </Link>
                <Link
                  to="/services"
                  className="border border-slate-800 text-slate-200 hover:bg-slate-900 hover:text-white px-7 py-3.5 rounded-xl font-medium text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 backdrop-blur-xs"
                >
                  <span>Explore Practice Areas</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Right Chambers Spotlight Bento */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-900/95 border border-slate-800/90 rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-xs space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="font-bold text-white text-base font-display">Chambers Overview</h3>
                    <p className="text-xs text-amber-400/90 font-medium">Delhi NCR & Uttar Pradesh Practice</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-amber-400">
                    <Scale size={20} className="stroke-[2.2]" />
                  </div>
                </div>

                <div className="space-y-4 text-xs text-slate-300">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-white block font-semibold">Dedicated Advocate Leads</strong>
                      <span className="text-slate-300">Advocate Mohit Bhardwaj & Advocate Akanksha Singh with individual specialized teams.</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-white block font-semibold">Confidential & Structured Strategy</strong>
                      <span className="text-slate-300">Every consultation includes thorough document review, statutory analysis, and cost roadmap.</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-white block font-semibold">Transparent Fixed Consultation Fee</strong>
                      <span className="text-slate-300">₹3,500 for a 45-minute comprehensive Video Call or In-Chamber session.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Aditya World City, Ghaziabad</span>
                  <a href="tel:+918527200481" className="text-amber-400 font-mono font-semibold hover:underline">
                    +91 8527200481
                  </a>
                </div>
              </div>

              {/* Quick Highlight Ticker */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-900/80 border border-slate-800/90 p-4 rounded-xl">
                  <span className="text-2xl font-bold text-white block font-display">15+</span>
                  <span className="text-xs text-slate-400">Specialized Practice Areas</span>
                </div>
                <div className="bg-slate-900/80 border border-slate-800/90 p-4 rounded-xl">
                  <span className="text-2xl font-bold text-white block font-display">100%</span>
                  <span className="text-xs text-slate-400">Case Confidentiality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Catalog Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200/80 px-2.5 py-1 rounded-full mb-3">
                <span>Legal Expertise</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight font-display">
                Specialized Practice Areas
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Rigorous representation across High Courts, District Courts, and Specialized Statutory Tribunals.
              </p>
            </div>

            <div className="mt-4 md:mt-0 flex items-center space-x-2">
              <Link
                to="/services"
                className="text-xs font-semibold uppercase tracking-wider text-slate-900 hover:text-amber-700 flex items-center transition-colors"
              >
                View all 15 Practice Areas <ChevronRight size={16} className="ml-1 text-amber-600" />
              </Link>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { id: 'all', label: 'All Key Areas' },
              { id: 'Litigation', label: 'Litigation & Court Appeals' },
              { id: 'Drafting & Corporate', label: 'Deeds & Contract Drafting' },
              { id: 'Tribunals & Specialized', label: 'RERA, CAT & Tribunals' },
              { id: 'Family & Civil', label: 'Matrimonial & Property' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-slate-950 text-amber-400 font-semibold shadow-xs border border-slate-900'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Practice Area Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPractices.map((practice) => (
              <div
                key={practice.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-amber-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center group-hover:bg-slate-950 group-hover:text-amber-400 transition-colors shadow-2xs">
                      {getIcon(practice.iconName)}
                    </div>
                    {practice.badge && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                        {practice.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 mb-2 leading-snug group-hover:text-amber-900 transition-colors font-display">
                    {practice.title}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium mb-3 line-clamp-1 font-mono">
                    {practice.statutoryReference}
                  </p>

                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-6">
                    {practice.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/services?matter=${practice.id}`}
                    className="text-xs font-semibold text-slate-900 hover:text-amber-700 flex items-center"
                  >
                    Details <ChevronRight size={14} className="ml-0.5 text-amber-600" />
                  </Link>

                  <Link
                    to={`/booking?service=${practice.id}`}
                    className="text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1 rounded-lg transition-colors"
                  >
                    Consult
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3.5 bg-slate-950 text-white hover:text-amber-300 text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-slate-900 transition-all shadow-xs border border-slate-800"
            >
              Browse Complete Practice Catalog (Cheque Bounce, CAT, Writs, Deeds, Corporate) →
            </Link>
          </div>
        </div>
      </section>

      {/* Case Studies Preview Section */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200/80 px-2.5 py-1 rounded-full">
              Proven Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mt-3 tracking-tight font-display">
              Anonymized Case Outcomes
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Representative matters demonstrating rigorous legal drafting, pre-litigation resolution, and decisive courtroom success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.slice(0, 3).map((cs) => (
              <div key={cs.id} className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 px-2.5 py-0.5 rounded-full text-slate-800">
                      {cs.category}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">{cs.forum}</span>
                  </div>

                  <h3 className="font-bold text-base text-slate-950 mb-3 leading-snug font-display">
                    {cs.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    <strong className="text-slate-900 font-semibold">Resolution:</strong> {cs.resolution}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80">
                  <Link
                    to="/case-studies"
                    className="text-xs font-semibold text-slate-900 hover:text-amber-700 inline-flex items-center"
                  >
                    Read full case analysis <ChevronRight size={14} className="ml-1 text-amber-600" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Banner CTA */}
      <section className="py-16 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 text-amber-400 flex items-center justify-center mx-auto shadow-sm">
            <Scale size={26} className="stroke-[2.2]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            Schedule a Confidential Legal Consultation
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Gain immediate strategic clarity. Speak directly with senior advocates, review all agreements and evidence, and establish your definitive legal roadmap.
          </p>

          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 max-w-md mx-auto text-xs text-slate-300 flex items-center justify-center space-x-3 shadow-inner">
            <Clock size={16} className="text-amber-400" />
            <span>45-Minute In-Depth Session (Video Call or In-Chamber) • ₹3,500</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/booking"
              className="w-full sm:w-auto bg-white text-slate-950 hover:bg-amber-50 hover:text-slate-900 px-8 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center space-x-2 border border-amber-100"
            >
              <Calendar size={16} className="text-amber-700" />
              <span>Book Appointment Now</span>
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto border border-slate-800 text-slate-200 hover:bg-slate-900 hover:text-white px-8 py-3.5 rounded-xl font-medium text-xs uppercase tracking-wider transition-all flex items-center justify-center"
            >
              Submit Case Inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
