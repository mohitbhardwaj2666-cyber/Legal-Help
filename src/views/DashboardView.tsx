import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, Briefcase, FileText, CheckCircle2, Clock, 
  Download, LogOut, User as UserIcon, Plus, Eye, Scale, AlertCircle
} from 'lucide-react';
import { storage } from '../lib/storage';
import { Booking, ClientUser } from '../types';

interface DashboardViewProps {
  user: ClientUser | null;
  onSignOut: () => void;
  onSignIn: (user: ClientUser) => void;
}

export function DashboardView({ user, onSignOut, onSignIn }: DashboardViewProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isAuthModal, setIsAuthModal] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const list = storage.getBookings(user ? user.id : undefined);
    setBookings(list);
  }, [user]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (isSignUp) {
      if (!authForm.fullName.trim() || !authForm.email.trim() || !authForm.phone.trim()) {
        setAuthError('Please fill out all fields.');
        return;
      }
      const newUser = storage.signUp(authForm.email, authForm.fullName, authForm.phone);
      onSignIn(newUser);
      setIsAuthModal(false);
    } else {
      if (!authForm.email.trim()) {
        setAuthError('Please enter your email.');
        return;
      }
      const existingUser = storage.signIn(authForm.email);
      onSignIn(existingUser);
      setIsAuthModal(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header with User Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl font-bold text-slate-900">Secure Client Portal</h1>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Encrypted & Active
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {user ? (
                <>Welcome back, <strong className="text-slate-900">{user.full_name || user.email}</strong> ({user.email})</>
              ) : (
                'Manage your scheduled appointments, problem briefs, and submitted documents.'
              )}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {user ? (
              <button
                onClick={onSignOut}
                className="inline-flex items-center text-xs font-medium bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-3.5 py-2 rounded-lg transition-colors shadow-xs"
              >
                <LogOut size={14} className="mr-1.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModal(true)}
                className="inline-flex items-center text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg transition-colors shadow-xs"
              >
                <UserIcon size={14} className="mr-1.5" />
                <span>Client Login / Register</span>
              </button>
            )}

            <Link
              to="/booking"
              className="inline-flex items-center text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg transition-colors shadow-xs space-x-1"
            >
              <Plus size={14} />
              <span>New Consultation</span>
            </Link>
          </div>
        </div>

        {/* Appointments Table Card */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
          <div className="p-5 bg-slate-50/70 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-sm text-slate-900 flex items-center">
              <Calendar size={16} className="mr-2 text-slate-700" />
              Scheduled Consultations & Case Files ({bookings.length})
            </h2>
            <span className="text-xs text-slate-500">Auto-synced</span>
          </div>

          {bookings.length === 0 ? (
            <div className="p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">No active consultations found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  You have not scheduled any sessions yet. Book a 45-minute confidential strategy session with our senior advocates.
                </p>
              </div>
              <Link
                to="/booking"
                className="inline-flex items-center text-xs font-semibold px-4 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                Schedule Appointment (₹3,500)
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {bookings.map((b) => (
                <div key={b.id} className="p-6 hover:bg-slate-50/60 transition-colors space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-slate-900">{b.service}</span>
                        <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {b.mode} Consultation
                        </span>
                        <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {b.payment_status} (₹{b.fee})
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-mono">
                        Booking ID: <strong className="text-slate-800">{b.id}</strong> • Transaction Ref: {b.transaction_id || 'N/A'}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="font-semibold text-xs text-slate-900">
                        {new Date(b.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                      <div className="text-xs text-slate-500">{b.time} Slot</div>
                    </div>
                  </div>

                  {/* Problem Brief preview if present */}
                  {b.problem_brief && (
                    <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700 border border-slate-200/80">
                      <strong className="block text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                        Submitted Case Brief:
                      </strong>
                      <p className="line-clamp-2 leading-relaxed">{b.problem_brief}</p>
                    </div>
                  )}

                  {/* Attachments preview if present */}
                  {b.attachments && b.attachments.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                        Attached Documents ({b.attachments.length}):
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {b.attachments.map((att) => (
                          <div
                            key={att.id}
                            className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-700 shadow-xs"
                          >
                            <FileText size={13} className="text-slate-500" />
                            <span className="max-w-[180px] truncate font-medium">{att.name}</span>
                            <span className="text-[10px] text-slate-400">({(att.size / 1024).toFixed(0)} KB)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Case Documents Storage Notice */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-start space-x-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Scale size={20} />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-slate-900">Post-Consultation Vakalatnama & Document Filing</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Following your strategy session, formal engagement through a registered Vakalatnama (Power of Attorney) will grant access to dedicated case tracking, court order downloads, and petition drafts within this portal.
            </p>
          </div>
        </div>

        {/* Auth Modal */}
        {isAuthModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-5 border border-slate-200">
              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mx-auto mb-3">
                  <Scale size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {isSignUp ? 'Create Client Account' : 'Client Portal Sign In'}
                </h3>
                <p className="text-xs text-slate-500">
                  Access your consultation history, files, and chamber communications.
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs flex items-center space-x-2 border border-red-200">
                  <AlertCircle size={14} className="flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
                {isSignUp && (
                  <>
                    <div>
                      <label className="block font-semibold text-slate-900 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={authForm.fullName}
                        onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-900 mb-1">Mobile Number</label>
                      <input
                        type="tel"
                        required
                        value={authForm.phone}
                        onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block font-semibold text-slate-900 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                    placeholder="client@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-900 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition-colors shadow-xs"
                >
                  {isSignUp ? 'Create Account' : 'Sign In to Portal'}
                </button>
              </form>

              <div className="pt-2 text-center text-xs text-slate-500">
                <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"} </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setAuthError('');
                  }}
                  className="text-slate-900 font-semibold underline"
                >
                  {isSignUp ? 'Sign In' : 'Create Free Account'}
                </button>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setIsAuthModal(false)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
