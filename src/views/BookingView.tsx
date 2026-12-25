import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Mail, Phone } from 'lucide-react';
import type { ClientUser } from '../types';

interface BookingViewProps {
  user: ClientUser | null;
}

export function BookingView({ user }: BookingViewProps) {
  void user;

  return (
    <div className="flex flex-grow items-center justify-center bg-slate-50 px-4 py-20">
      <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
          <AlertCircle size={24} />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-slate-950">Online booking is unavailable</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Online consultation booking, payment confirmation, and document uploads are currently unavailable.
          To discuss a consultation, please contact the chambers directly.
        </p>

        <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5 text-left text-sm text-slate-700">
          <a href="tel:+918527200481" className="flex items-center gap-3 py-2 font-medium hover:text-amber-800">
            <Phone size={17} className="text-amber-700" />
            <span>+91 8527200481</span>
          </a>
          <a href="tel:+918860369570" className="flex items-center gap-3 py-2 font-medium hover:text-amber-800">
            <Phone size={17} className="text-amber-700" />
            <span>+91 8860369570</span>
          </a>
          <a href="mailto:bhardwajandsinghassociates@gmail.com" className="flex items-center gap-3 py-2 font-medium hover:text-amber-800">
            <Mail size={17} className="text-amber-700" />
            <span>bhardwajandsinghassociates@gmail.com</span>
          </a>
        </div>

        <Link to="/contact" className="mt-7 inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
          Contact Chambers
        </Link>
      </section>
    </div>
  );
}

