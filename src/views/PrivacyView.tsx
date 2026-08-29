import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function PrivacyView() {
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
              Data Privacy & Privilege
            </span>
            <h1 className="text-3xl font-bold text-slate-900">Privacy Policy & Client Data Protection</h1>
            <p className="text-xs text-slate-500 mt-1">Last Updated: May 2026 • Bhardwaj & Singh Associates</p>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed divide-y divide-slate-100">
            <div className="space-y-2 pt-4 first:pt-0">
              <h2 className="font-bold text-base text-slate-900">1. Commitment to Client Confidentiality</h2>
              <p>
                Bhardwaj & Singh Associates treats all client communications, uploaded evidence, contracts, notices, and personal identifying information with the highest degree of confidentiality in accordance with Bar Council of India standards and the Digital Personal Data Protection Act, 2023 (DPDP Act).
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">2. Information Collected</h2>
              <p>We collect only necessary information required to facilitate consultations and legal advocacy:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>Full Name, Mobile Number (for WhatsApp/phone coordination), and Email Address</li>
                <li>Matter category and client problem brief summary</li>
                <li>Uploaded file attachments (contracts, demand notices, FIR copies, court orders)</li>
                <li>UPI Transaction Reference numbers for appointment verification</li>
              </ul>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">3. Purpose and Use of Data</h2>
              <p>
                All data collected is used solely for evaluating legal merits, conflict checking, scheduling consultation slots, preparing courtroom filings, and communicating official case updates. We do not sell, rent, or trade your data to third parties under any circumstances.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <h2 className="font-bold text-base text-slate-900">4. Contacting the Data Protection Lead</h2>
              <p>
                For any data access, rectification, or file purge requests, you may contact our chambers at <a href="mailto:bhardwajandsinghassociates@gmail.com" className="text-blue-700 underline font-medium">bhardwajandsinghassociates@gmail.com<br />adv.mohit.bhardwaj1@gmail.com</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
