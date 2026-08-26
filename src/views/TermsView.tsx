import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export function TermsView() {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/"
          className="inline-flex items-center text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} className="mr-1" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-8 sm:p-12 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md mb-2 inline-block">
              Legal Compliance
            </span>
            <h1 className="text-3xl font-bold text-slate-900">Terms of Engagement & Service</h1>
            <p className="text-xs text-slate-500 mt-1">Last Updated: May 2026 • Bhardwaj & Singh Associates</p>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed divide-y divide-slate-100">
            <div className="space-y-2 pt-4 first:pt-0">
              <h2 className="font-bold text-base text-slate-900">1. Bar Council of India Compliance & Non-Solicitation</h2>
              <p>
                In compliance with the Advocates Act, 1961 and the rules framed by the Bar Council of India, this website is intended solely for informational purposes and does not constitute advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever by Bhardwaj & Singh Associates or its advocates.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">2. No Attorney-Client Relationship on Browsing</h2>
              <p>
                Accessing this website, submitting an unconfirmed inquiry, or reading legal insight articles does not automatically create an advocate-client relationship. A formal attorney-client relationship is established only upon the completion of a consultation booking, conflict check, and execution of a formal Vakalatnama or Legal Representation Agreement.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">3. Consultation Bookings & UPI Payments</h2>
              <p>
                Consultation sessions (Video Call or In-Chamber) are scheduled for 45 minutes at a standard fee of ₹3,500. Payments are made via the chambers UPI infrastructure (8527200481@yescred). Once booked, rescheduling can be requested up to 4 hours prior to the slot.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">4. Document Confidentiality & Privilege</h2>
              <p>
                All documents, notices, return memos, agreements, and problem briefs uploaded via this portal are strictly confidential and protected by statutory attorney-client privilege under the Indian Evidence Act, 1872 / Bharatiya Sakshya Adhiniyam.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">5. Jurisdiction & Disputes</h2>
              <p>
                Any dispute arising out of or in connection with the use of this website or professional engagement shall be subject to the exclusive jurisdiction of the competent courts in Delhi and Ghaziabad, Uttar Pradesh, India.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
