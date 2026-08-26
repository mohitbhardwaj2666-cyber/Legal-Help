import { Link } from 'react-router-dom';
import { Scale, MapPin, Phone, Mail, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/practiceAreas';

export function Footer() {
  return (
    <>
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800/90 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Chambers Profile */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-amber-400 shadow-xs">
                  <Scale size={24} className="stroke-[2.2]" />
                </div>
                <div>
                  <span className="font-brand font-bold text-lg tracking-tight block text-white">
                    Bhardwaj & Singh Associates
                  </span>
                  <span className="text-[10px] text-amber-400/90 uppercase tracking-widest block font-medium">
                    Advocates & Legal Consultants
                  </span>
                </div>
              </div>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                Strategic counsel and courtroom advocacy before Delhi High Court, District Courts, UP RERA, Central Administrative Tribunal (CAT), NCLT, and Specialized Tribunals. Meticulous case preparation and client confidentiality.
              </p>

              <div className="flex items-center space-x-3 text-xs text-slate-400 pt-2">
                <span className="inline-flex items-center text-amber-300/90 font-medium">
                  <ShieldCheck size={14} className="mr-1 text-amber-400" />
                  Bar Council of India Compliant
                </span>
                <span className="text-slate-700">•</span>
                <span className="text-slate-400">Delhi & UP Jurisdiction</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs font-mono text-amber-400/90">
                Chambers
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li><Link to="/" className="hover:text-amber-300 text-slate-300 transition-colors">Home Overview</Link></li>
                <li><Link to="/about" className="hover:text-amber-300 text-slate-300 transition-colors">Advocate Profiles</Link></li>
                <li><Link to="/services" className="hover:text-amber-300 text-slate-300 transition-colors">Practice Areas (15)</Link></li>
                <li><Link to="/case-studies" className="hover:text-amber-300 text-slate-300 transition-colors">Case Studies</Link></li>
                <li><Link to="/blog" className="hover:text-amber-300 text-slate-300 transition-colors">Legal Insights</Link></li>
                <li><Link to="/dashboard" className="hover:text-amber-300 text-slate-300 transition-colors">Client Portal</Link></li>
                <li><Link to="/booking" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Book Consultation (₹3,500)</Link></li>
              </ul>
            </div>

            {/* Practice Areas Highlights */}
            <div>
              <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs font-mono text-amber-400/90">
                Core Practices
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                {PRACTICE_AREAS.slice(0, 6).map((practice) => (
                  <li key={practice.id}>
                    <Link to={`/services?matter=${practice.id}`} className="hover:text-white transition-colors">
                      {practice.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/services" className="text-amber-400 hover:text-amber-300 hover:underline font-medium">
                    View all 15 Practice Areas →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div>
              <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs font-mono text-amber-400/90">
                Contact Chambers
              </h3>
              <ul className="space-y-3.5 text-xs">
                <li className="flex items-start text-slate-300">
                  <MapPin size={16} className="mr-2 mt-0.5 text-amber-400 flex-shrink-0" />
                  <span className="leading-relaxed text-slate-300">
                    LE/A 603, Luxuria Estate,<br />
                    Sector 6, Aditya World City,<br />
                    Ghaziabad 201002, NCR
                  </span>
                </li>
                <li className="flex items-center text-slate-300">
                  <Phone size={15} className="mr-2 text-amber-400 flex-shrink-0" />
                  <a href="tel:+918527200481" className="hover:text-amber-300 font-mono transition-colors">
                    +91 8527200481
                  </a>
                </li>
                <li className="flex items-start text-slate-300">
                  <Mail size={15} className="mr-2 mt-0.5 text-amber-400 flex-shrink-0" />
                  <div className="space-y-0.5">
                    <a href="mailto:adv.mohit.bhardwaj1@gmail.com" className="block hover:text-amber-300 transition-colors truncate">
                      adv.mohit.bhardwaj1@gmail.com
                    </a>
                    <a href="mailto:akanksha.my21@gmail.com" className="block hover:text-amber-300 transition-colors truncate">
                      akanksha.my21@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start text-slate-400">
                  <Clock size={15} className="mr-2 mt-0.5 text-slate-500 flex-shrink-0" />
                  <span>
                    Mon - Fri: 10:00 AM - 7:00 PM<br />
                    Sat: 10:00 AM - 2:00 PM
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bar Council of India Compliance & Copyright */}
          <div className="border-t border-slate-800/80 mt-12 pt-8 text-xs text-slate-500 space-y-4">
            <p className="leading-relaxed text-[11px] text-slate-400">
              <strong className="text-slate-300">Bar Council of India Disclaimer:</strong> As per the rules of the Bar Council of India, law firms and advocates are not permitted to solicit work or advertise. The information provided under this website is available at the user&apos;s request solely for informational purposes and should not be interpreted as soliciting or advertisement.
            </p>

            <div className="flex flex-col sm:flex-row justify-between items-center pt-2 gap-3">
              <p>&copy; {new Date().getFullYear()} Bhardwaj & Singh Associates. All rights reserved.</p>
              <div className="flex space-x-6">
                <Link to="/privacy" className="hover:text-amber-300 text-slate-400 transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-amber-300 text-slate-400 transition-colors">Terms of Service</Link>
                <Link to="/contact" className="hover:text-amber-300 text-slate-400 transition-colors">Chambers Location</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/918527200481?text=Hello%20Advocate%20Bhardwaj,%20I%20would%20like%20to%20inquire%20about%20a%20legal%20consultation"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-700 hover:bg-emerald-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-105 border border-emerald-500/40"
        aria-label="Direct WhatsApp Consultation"
        title="Direct WhatsApp Consultation with Chambers"
      >
        <MessageCircle size={28} />
      </a>
    </>
  );
}
