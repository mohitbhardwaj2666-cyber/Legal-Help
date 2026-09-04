import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, MessageCircle, 
  CheckCircle2, AlertCircle, Send, Scale 
} from 'lucide-react';
import { PRACTICE_AREAS } from '../data/practiceAreas';
import { FileUpload } from '../components/FileUpload';
import { storage } from '../lib/storage';
import { FileAttachment, ClientUser } from '../types';

interface ContactViewProps {
  user: ClientUser | null;
}

export function ContactView({ user }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: user ? user.full_name : '',
    email: user ? user.email : '',
    phone: user ? user.phone : '',
    matterCategory: 'Cheque Bounce (Sec 138 NI Act)',
    message: '',
  });

  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setStatus('loading');

    setTimeout(() => {
      try {
        storage.saveContactMessage({
          user_id: user ? user.id : undefined,
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          matterCategory: formData.matterCategory,
          message: formData.message.trim(),
          attachments: attachments,
        });

        setStatus('success');
        setFormData({
          name: user ? user.full_name : '',
          email: user ? user.email : '',
          phone: user ? user.phone : '',
          matterCategory: 'Cheque Bounce (Sec 138 NI Act)',
          message: '',
        });
        setAttachments([]);
      } catch (err) {
        console.error(err);
        setStatus('error');
        setErrorMessage('Failed to transmit message. Please try again.');
      }
    }, 800);
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 border border-amber-200/80 px-3 py-1 rounded-full mb-3">
            <span>Direct Chambers Contact</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight font-display">
            Contact Chambers & Submit Inquiry
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Reach out directly to Advocate Mohit Bhardwaj & Advocate Akanksha Singh for case inquiries, document reviews, or general consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Chambers Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-950 text-white rounded-2xl p-8 shadow-xl space-y-6 border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
                  <Scale size={22} className="stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white font-display">Chambers Office</h3>
                  <p className="text-xs text-slate-400">Ghaziabad & Delhi NCR</p>
                </div>
              </div>

              <div className="space-y-5 text-xs text-slate-300">
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-xs font-semibold">Primary Physical Chambers</strong>
                    <span className="leading-relaxed text-slate-300"><strong className="block text-amber-300">Primary Office Address</strong>LE/A 603, Luxuria Estate, Sector 6, Aditya World City,<br />Ghaziabad 201002<br /><strong className="mt-2 block text-white">Patiala House Court Chamber</strong>Chamber 160, Patiala House Court,<br />New Delhi – 110001<br /><strong className="mt-2 block text-white">Ghaziabad Civil Court Chamber</strong>E-88, Collectorate Compound, Civil Court,<br />Raj Nagar, Ghaziabad – 201001</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-xs font-semibold">Direct Chambers Line</strong>
                    <a href="tel:+918527200481" className="text-amber-300 hover:text-amber-200 font-mono text-sm block mt-0.5 font-semibold">+91 8527200481</a>
                    <a href="tel:+918860369570" className="text-amber-300 hover:text-amber-200 font-mono text-sm block font-semibold">+91 8860369570</a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-xs font-semibold">Official Email Addresses</strong>
                    <a href="mailto:bhardwajandsinghassociates@gmail.com" className="block text-slate-300 hover:text-white truncate">
                      bhardwajandsinghassociates@gmail.com<br />adv.mohit.bhardwaj1@gmail.com
                    </a>
                    <a href="mailto:akanksha.my21@gmail.com" className="block text-slate-300 hover:text-white truncate">
                      akanksha.my21@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-xs font-semibold">Chambers Consultation Hours</strong>
                    <span className="text-slate-300">
                      Monday - Friday: 10:00 AM - 07:00 PM<br />
                      Saturday: 10:00 AM - 02:00 PM<br />
                      Sunday: Closed (Court Prep)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <a
                  href="https://wa.me/918527200481"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl inline-flex items-center space-x-1.5 transition-colors shadow-xs"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp Message</span>
                </a>

                <span className="text-[11px] text-slate-400 font-medium">Strict Confidentiality</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form with File Attachment */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 shadow-xs space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-950 font-display">Submit Case Inquiry / Problem Brief</h2>
              <p className="text-xs text-slate-500 mt-1">
                Provide a summary of your legal dispute. You may attach relevant contracts, court orders, or notices for assessment.
              </p>
            </div>

            {status === 'success' && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-start space-x-3">
                <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Inquiry Successfully Transmitted</strong>
                  <span>Your case brief and documents have been received by chambers counsel. We will review and respond within 24 business hours.</span>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start space-x-3">
                <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Error Transmitting Inquiry</strong>
                  <span>{errorMessage || 'Please verify your information and try again.'}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Advocate / Client Full Name"
                    className="w-full px-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white transition-all font-medium font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="client@example.com"
                    className="w-full px-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Matter Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.matterCategory}
                    onChange={(e) => setFormData({ ...formData, matterCategory: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white transition-all font-medium"
                  >
                    {PRACTICE_AREAS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Problem Brief Text Area */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Brief of Your Legal Problem / Dispute <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline key background facts, dates of transactions or notices, opposite party details, and specific relief you seek..."
                  className="w-full px-4 py-3 bg-slate-50/80 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:bg-white resize-none transition-all font-medium leading-relaxed"
                ></textarea>
              </div>

              {/* File Attachment Upload */}
              <div>
                <FileUpload
                  attachments={attachments}
                  onAttachmentsChange={setAttachments}
                  label="Attach Legal Documents / Notices (Optional)"
                  helperText="Upload any agreement, legal notice, court summons, or FIR (PDF, DOC, PNG, JPG up to 15MB)."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 bg-slate-950 hover:bg-slate-900 text-white hover:text-amber-300 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center space-x-2 disabled:opacity-50 border border-slate-800 cursor-pointer"
                >
                  <Send size={15} className="text-amber-400" />
                  <span>{status === 'loading' ? 'Transmitting...' : 'Submit Case Inquiry'}</span>
                </button>
                <p className="text-[11px] text-slate-400 text-center mt-2">
                  All communications protected under Indian Advocate-Client legal privilege.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
