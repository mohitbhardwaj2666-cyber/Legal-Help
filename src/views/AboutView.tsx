import { Link } from 'react-router-dom';
import { Scale, Award, CheckCircle2, ChevronRight, BookOpen, Calendar, MapPin } from 'lucide-react';

export function AboutView() {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200/80 px-3 py-1 rounded-full mb-3">
            <span>Chambers Leadership</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight font-display">
            The Chambers of Bhardwaj & Singh
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            A distinguished legal practice delivering rigorous courtroom representation, high-stakes commercial drafting, and compassionate family dispute counseling across Delhi NCR.
          </p>
        </div>

        {/* Advocate Mohit Bhardwaj Profile */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200/90 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 bg-slate-950 text-slate-200 p-8 flex flex-col justify-between relative overflow-hidden border-r border-slate-800">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 shadow-sm">
                  <Scale size={28} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-amber-400/90 font-bold block">Counsel & Managing Partner</span>
                  <h2 className="text-2xl font-bold text-white mt-1 font-display">Advocate Mohit Bhardwaj</h2>
                  <p className="text-xs text-slate-400 font-mono mt-1">High Court of Delhi & District Courts</p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-800 text-xs text-slate-400 space-y-2">
                <p className="italic text-slate-300 font-serif">
                  "Justice requires uncompromising preparation, rapid procedural agility, and an absolute commitment to client outcome."
                </p>
                <div className="pt-2 text-[11px] text-slate-400">
                  <span>Admitted to Bar • Delhi NCR & UP Jurisdiction</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 p-8 lg:p-10 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-950 font-display">Background & Practice Philosophy</h3>
                <div className="w-12 h-1 bg-amber-600 rounded-full mt-2"></div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Advocate Mohit Bhardwaj represents corporations, SMEs, homebuyers, and individuals across high-stakes litigation before the Delhi High Court, District Courts of Delhi and Uttar Pradesh, UP RERA Authority, and Central Administrative Tribunal (CAT). His courtroom approach centers on deep evidentiary scrutiny, aggressive defense of statutory timelines, and tactical deployment of summary recovery remedies.
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                Beyond dispute resolution, he regularly advises entrepreneurs and growing businesses on complex contract vetting, Master Services Agreements (MSAs), shareholders covenants, and pre-litigation recovery under Section 138 of the Negotiable Instruments Act.
              </p>

              <div className="pt-2">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-900 mb-3 flex items-center">
                  <Award size={16} className="mr-1.5 text-amber-700" /> Core Focus Areas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>Cheque Bounce (Sec 138 NI Act) & Summary Recovery</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>High Court Appeals, Writs & Section 482 Quashing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>UP RERA Authority & Delayed Possession Compensation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>Commercial Contracts, Deed Drafting & Conveyancing</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/booking?service=cheque-bounce"
                  className="bg-slate-950 hover:bg-slate-900 text-white hover:text-amber-300 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors inline-flex items-center space-x-1.5 shadow-xs border border-slate-800"
                >
                  <Calendar size={14} className="text-amber-400" />
                  <span>Book Consultation</span>
                </Link>
                <a href="mailto:adv.mohit.bhardwaj1@gmail.com" className="text-xs text-slate-600 hover:text-slate-950 font-medium">
                  adv.mohit.bhardwaj1@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Advocate Akanksha Singh Profile */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200/90 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 bg-slate-950 text-slate-200 p-8 flex flex-col justify-between relative overflow-hidden border-r border-slate-800">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 shadow-sm">
                  <Scale size={28} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-amber-400/90 font-bold block">Counsel & Partner</span>
                  <h2 className="text-2xl font-bold text-white mt-1 font-display">Advocate Akanksha Singh</h2>
                  <p className="text-xs text-slate-400 font-mono mt-1">Matrimonial & Civil Law Practice</p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-800 text-xs text-slate-400 space-y-2">
                <p className="italic text-slate-300 font-serif">
                  "Every family dispute carries profound human weight. Our mission is to secure client dignity, financial safety, and long-term peace."
                </p>
                <div className="pt-2 text-[11px] text-slate-400">
                  <span>Admitted to Bar • Delhi NCR Jurisdiction</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 p-8 lg:p-10 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-950 font-display">Background & Practice Philosophy</h3>
                <div className="w-12 h-1 bg-amber-600 rounded-full mt-2"></div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Advocate Akanksha Singh spearheads the firm&apos;s Matrimonial, Family, and Civil Rights practice. She is recognized for combining empathetic, judgment-free personal counseling with assertive, unyielding advocacy in contested family matters, domestic violence (PWDVA) proceedings, and child custody negotiations.
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                Her approach prioritizes negotiated settlement agreements (MoU) and fast-track mutual consent divorce petitions with statutory cooling period waivers wherever possible, safeguarding clients from protracted multi-year family court distress.
              </p>

              <div className="pt-2">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-900 mb-3 flex items-center">
                  <Award size={16} className="mr-1.5 text-amber-700" /> Core Focus Areas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>Mutual Consent Divorce & 6-Month Cooling Waivers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>Domestic Violence (PWDVA) & Section 498A Defense</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>Child Custody, Guardianship & Parental Visitation Rights</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 size={15} className="text-amber-700 flex-shrink-0" />
                    <span>Permanent Alimony & Maintenance under Sec 125 CrPC</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/booking?service=matrimonial"
                  className="bg-slate-950 hover:bg-slate-900 text-white hover:text-amber-300 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors inline-flex items-center space-x-1.5 shadow-xs border border-slate-800"
                >
                  <Calendar size={14} className="text-amber-400" />
                  <span>Book Consultation</span>
                </Link>
                <a href="mailto:akanksha.my21@gmail.com" className="text-xs text-slate-600 hover:text-slate-950 font-medium">
                  akanksha.my21@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Chambers Principles & Jurisdiction */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-900 border border-amber-200/60 flex items-center justify-center">
              <BookOpen size={20} />
            </div>
            <h4 className="font-bold text-slate-950 text-base font-display">Uncompromising Diligence</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every petition, agreement, and legal notice undergoes rigorous multi-layer cross-verification to prevent loopholes and ensure trial durability.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-900 border border-amber-200/60 flex items-center justify-center">
              <Scale size={20} className="stroke-[2.2]" />
            </div>
            <h4 className="font-bold text-slate-950 text-base font-display">Client Confidentiality</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Privileged attorney-client confidentiality is maintained across all communications, evidence archives, and digital client portal records.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-900 border border-amber-200/60 flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <h4 className="font-bold text-slate-950 text-base font-display">Delhi NCR Physical Chambers</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Centrally situated at Aditya World City, Ghaziabad with regular courtroom appearance schedules across Delhi High Court and District Courts.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-slate-950 text-white rounded-2xl p-8 text-center space-y-4 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
          <h3 className="text-2xl font-bold font-display">Have a Legal Question for Our Chambers?</h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Book a 45-minute confidential strategy session or submit your case details with relevant documents for evaluation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/booking"
              className="bg-white text-slate-950 hover:bg-amber-50 hover:text-slate-900 px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors shadow-xl border border-amber-100"
            >
              Book Consultation (₹3,500)
            </Link>
            <Link
              to="/contact"
              className="border border-slate-800 text-white hover:bg-slate-900 px-6 py-3 rounded-xl text-xs font-medium uppercase tracking-wider transition-colors"
            >
              Contact Chambers Office
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
