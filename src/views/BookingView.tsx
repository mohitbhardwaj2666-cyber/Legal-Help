import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, CheckCircle2, Clock, ShieldCheck, 
  MapPin, Video, Building, AlertCircle, FileText, ArrowLeft,
  Search, HelpCircle
} from 'lucide-react';
import { PRACTICE_AREAS, GENERAL_ADVISORY_SERVICE } from '../data/practiceAreas';
import { FileUpload } from '../components/FileUpload';
import { storage } from '../lib/storage';
import { FileAttachment, ClientUser } from '../types';

interface BookingViewProps {
  user: ClientUser | null;
}

const ALL_TIME_SLOTS = [
  { value: '10:00', label: '10:00 AM - 10:45 AM' },
  { value: '11:30', label: '11:30 AM - 12:15 PM' },
  { value: '14:00', label: '02:00 PM - 02:45 PM' },
  { value: '16:00', label: '04:00 PM - 04:45 PM' },
  { value: '17:30', label: '05:30 PM - 06:15 PM' },
];

export function BookingView({ user }: BookingViewProps) {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(serviceParam || 'cheque-bounce');
  const [categorySearchQuery, setCategorySearchQuery] = useState('');
  
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '10:00',
    mode: 'video' as 'video' | 'in-person',
    name: user ? user.full_name : '',
    email: user ? user.email : '',
    phone: user ? user.phone : '',
    problemBrief: '',
  });

  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const [transactionId, setTransactionId] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string>('');

  useEffect(() => {
    if (serviceParam) {
      const exists = PRACTICE_AREAS.some(p => p.id === serviceParam);
      if (exists) setSelectedServiceId(serviceParam);
    }
  }, [serviceParam]);

  const getMinDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 60);
    return d.toISOString().split('T')[0];
  };

  useEffect(() => {
    if (!bookingData.date) {
      setBookedTimes([]);
      return;
    }
    const times = storage.getBookedTimes(bookingData.date);
    setBookedTimes(times);

    if (times.includes(bookingData.time)) {
      const available = ALL_TIME_SLOTS.find(slot => !times.includes(slot.value));
      if (available) {
        setBookingData(prev => ({ ...prev, time: available.value }));
      }
    }
  }, [bookingData.date]);

  // Filter categories for the selector
  const matchingCategories = useMemo(() => {
    const q = categorySearchQuery.trim().toLowerCase();
    if (!q) return PRACTICE_AREAS;
    return PRACTICE_AREAS.filter(area => 
      area.title.toLowerCase().includes(q) || 
      area.statutoryReference.toLowerCase().includes(q) ||
      area.keywords.some(k => k.toLowerCase().includes(q))
    );
  }, [categorySearchQuery]);

  const currentServiceObj = useMemo(() => {
    return PRACTICE_AREAS.find(p => p.id === selectedServiceId) || GENERAL_ADVISORY_SERVICE;
  }, [selectedServiceId]);
  if (!user) {
    return (
      <div className="flex flex-grow items-center justify-center bg-slate-50 px-4 py-20">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-950">Client account required</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">Consultation scheduling and payment are available only after you create or access a client account.</p>
          <Link to="/dashboard" className="mt-6 inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white">Create an account or sign in</Link>
        </div>
      </div>
    );
  }

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedServiceId) {
      setErrorMsg('Please select a Matter Category.');
      return;
    }
    if (!bookingData.date) {
      setErrorMsg('Please choose a valid consultation date.');
      return;
    }
    if (!bookingData.name.trim() || !bookingData.phone.trim() || !bookingData.email.trim()) {
      setErrorMsg('Please provide your full name, mobile number, and email address.');
      return;
    }
    if (bookedTimes.includes(bookingData.time)) {
      setErrorMsg('That time slot was recently reserved. Please select another slot.');
      return;
    }

    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalBooking = () => {
    setShowConfirmModal(false);
    setIsProcessing(true);

    setTimeout(() => {
      try {
        const newBooking = storage.saveBooking({
          user_id: user ? user.id : undefined,
          service: currentServiceObj.title,
          date: bookingData.date,
          time: bookingData.time,
          name: bookingData.name.trim(),
          email: bookingData.email.trim(),
          phone: bookingData.phone.trim(),
          mode: bookingData.mode,
          status: 'Confirmed',
          payment_status: 'Paid',
          fee: 3500,
          transaction_id: transactionId.trim() || 'UPI-REF-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
          problem_brief: bookingData.problemBrief.trim(),
          attachments: attachments,
        });

        setConfirmedBookingId(newBooking.id);
        setIsProcessing(false);
        setStep(3);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        console.error(err);
        setErrorMsg('Failed to record booking. Please try again.');
        setIsProcessing(false);
      }
    }, 1200);
  };

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Step Progress Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md mb-2">
            <span>Direct Chamber Booking</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Schedule a Confidential Consultation</h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            45-Minute In-Depth Legal Strategy Session with Senior Counsel • Fee: ₹3,500
          </p>

          {/* Stepper Dots */}
          <div className="flex items-center justify-center space-x-3 mt-6">
            <div className={`flex items-center space-x-2 text-xs font-semibold ${step >= 1 ? 'text-slate-900' : 'text-slate-400'}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'}`}>1</span>
              <span>Matter & Details</span>
            </div>
            <div className={`w-8 h-0.5 ${step >= 2 ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
            <div className={`flex items-center space-x-2 text-xs font-semibold ${step >= 2 ? 'text-slate-900' : 'text-slate-400'}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'}`}>2</span>
              <span>UPI Payment</span>
            </div>
            <div className={`w-8 h-0.5 ${step >= 3 ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
            <div className={`flex items-center space-x-2 text-xs font-semibold ${step >= 3 ? 'text-slate-900' : 'text-slate-400'}`}>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${step >= 3 ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'}`}>3</span>
              <span>Confirmation</span>
            </div>
          </div>
        </div>

        {/* Step 1: Form */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
            <div className="p-6 sm:p-8 lg:p-10">
              {errorMsg && (
                <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center space-x-2">
                  <AlertCircle size={16} className="flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleProceedToPayment} className="space-y-6">
                {/* 1. Matter Category Selection with Search */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-semibold text-slate-900">
                      Matter Category <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-slate-500 font-normal">15 Specialized Practice Areas</span>
                  </div>

                  {/* Clean Search Input to Filter Dropdown */}
                  <div className="relative">
                    <input
                      type="text"
                      value={categorySearchQuery}
                      onChange={(e) => setCategorySearchQuery(e.target.value)}
                      placeholder="Search matter (e.g. cheque bounce, high court, CAT, deed, contract)..."
                      className="w-full pl-3.5 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    <Search size={15} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Select Dropdown with Clean Options */}
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  >
                    {matchingCategories.length === 0 ? (
                      <option value="general-advisory">General Legal Advisory (Recommended for your search)</option>
                    ) : (
                      matchingCategories.map((area) => (
                        <option key={area.id} value={area.id}>
                          {area.title} — {area.category}
                        </option>
                      ))
                    )}
                  </select>

                  {categorySearchQuery && matchingCategories.length === 0 && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800 flex items-start space-x-2 mt-1">
                      <HelpCircle size={15} className="flex-shrink-0 mt-0.5 text-blue-600" />
                      <div>
                        <span>No specific match found for "{categorySearchQuery}". We have pre-selected <strong>General Legal Advisory</strong>. Our advocates will evaluate your matter in detail.</span>
                      </div>
                    </div>
                  )}

                  {/* Selected Matter Details Badge */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-600 flex items-start justify-between">
                    <div>
                      <span className="font-semibold text-slate-900 block">{currentServiceObj.title}</span>
                      <span className="text-[11px] text-slate-500 font-mono">{currentServiceObj.statutoryReference}</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold bg-slate-200 px-2 py-0.5 rounded text-slate-700">
                      {currentServiceObj.category}
                    </span>
                  </div>
                </div>

                {/* 2. Consultation Mode */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900">
                    Consultation Mode <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label
                      className={`border rounded-xl p-4 flex items-center space-x-3 cursor-pointer transition-all ${
                        bookingData.mode === 'video'
                          ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                          : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <input
                        type="radio"
                        name="mode"
                        value="video"
                        checked={bookingData.mode === 'video'}
                        onChange={() => setBookingData({ ...bookingData, mode: 'video' })}
                        className="hidden"
                      />
                      <div className={`p-2 rounded-lg ${bookingData.mode === 'video' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'}`}>
                        <Video size={18} />
                      </div>
                      <div>
                        <strong className="block text-xs font-semibold">Video Conference</strong>
                        <span className={`text-[11px] block ${bookingData.mode === 'video' ? 'text-slate-300' : 'text-slate-500'}`}>
                          Google Meet / Zoom link sent to email
                        </span>
                      </div>
                    </label>

                    <label
                      className={`border rounded-xl p-4 flex items-center space-x-3 cursor-pointer transition-all ${
                        bookingData.mode === 'in-person'
                          ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                          : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <input
                        type="radio"
                        name="mode"
                        value="in-person"
                        checked={bookingData.mode === 'in-person'}
                        onChange={() => setBookingData({ ...bookingData, mode: 'in-person' })}
                        className="hidden"
                      />
                      <div className={`p-2 rounded-lg ${bookingData.mode === 'in-person' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'}`}>
                        <Building size={18} />
                      </div>
                      <div>
                        <strong className="block text-xs font-semibold">In-Chamber Meeting</strong>
                        <span className={`text-[11px] block ${bookingData.mode === 'in-person' ? 'text-slate-300' : 'text-slate-500'}`}>
                          LE/A 603, Aditya World City, Ghaziabad
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 3. Single Date & Single Clean Time Slot (Fixing the duplicate time bug) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-1.5">
                      Select Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      min={getMinDate()}
                      max={getMaxDate()}
                      value={bookingData.date}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      className="w-full px-3.5 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-1.5">
                      Select Time Slot <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={bookingData.time}
                      onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                      className="w-full px-3.5 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    >
                      {ALL_TIME_SLOTS.map((slot) => {
                        const isBooked = bookedTimes.includes(slot.value);
                        return (
                          <option key={slot.value} value={slot.value} disabled={isBooked}>
                            {slot.label} {isBooked ? '(Booked)' : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                {/* 4. Client Details */}
                <div className="pt-2 border-t border-slate-200 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Client Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={bookingData.name}
                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Mobile Number (WhatsApp) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                        placeholder="rajesh@example.com"
                        className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* 5. Matter Brief Text Area */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-semibold text-slate-900">
                      Brief Description of Your Legal Matter / Issue (Optional)
                    </label>
                    <span className="text-xs text-slate-400 font-mono">
                      {bookingData.problemBrief.length}/1000
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    maxLength={1000}
                    value={bookingData.problemBrief}
                    onChange={(e) => setBookingData({ ...bookingData, problemBrief: e.target.value })}
                    placeholder="Provide a brief summary of facts: key dates, parties involved, current dispute status, or notice received. Our advocates will review this prior to your consultation."
                    className="w-full px-3.5 py-3 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 resize-none"
                  ></textarea>
                </div>

                {/* 6. File Upload Component with File Attachment Support */}
                <div className="pt-2">
                  <FileUpload
                    attachments={attachments}
                    onAttachmentsChange={setAttachments}
                    label="Supporting Documents / Case Attachments (Optional)"
                    helperText="Attach relevant notices, agreements, court orders, FIR, or proof (PDF, DOCX, PNG, JPG up to 15MB each)."
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to UPI Payment (₹3,500)</span>
                    <CheckCircle2 size={18} />
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-2.5">
                    Your appointment is held for 15 minutes while you complete the payment step.
                  </p>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Step 2: UPI Payment */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Complete Consultation Fee</h2>
                  <p className="text-xs text-slate-500">Scan QR Code or pay via UPI ID</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 uppercase tracking-wider block">Total Amount</span>
                  <span className="text-2xl font-bold text-slate-900">₹3,500.00</span>
                </div>
              </div>

              {/* Booking Summary Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Matter Category:</span>
                  <strong className="text-slate-900">{currentServiceObj.title}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Date & Time:</span>
                  <strong className="text-slate-900">
                    {new Date(bookingData.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} at {bookingData.time}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Consultation Mode:</span>
                  <span className="capitalize font-semibold text-slate-900">{bookingData.mode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Client:</span>
                  <span className="text-slate-900">{bookingData.name} ({bookingData.phone})</span>
                </div>
                {attachments.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Attached Documents:</span>
                    <span className="text-slate-900 font-medium">{attachments.length} file(s) attached</span>
                  </div>
                )}
              </div>

              {/* UPI Payment Centerpiece */}
              <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-white text-center space-y-4">
                <div className="inline-block p-1 bg-slate-900 text-white rounded-md text-[11px] font-semibold uppercase tracking-wider px-3 py-1">
                  Official Chambers UPI
                </div>

                {/* QR Code Container */}
                <div className="flex justify-center py-2">
                  <div className="w-52 h-52 bg-white border-2 border-slate-900/20 rounded-2xl p-3 shadow-md flex items-center justify-center">
                    <img
                      src="/upi-qr-code.png"
                      alt="UPI QR Code for Bhardwaj & Singh Associates (8527200481@yescred)"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        // Fallback visually if static file isn't physically on disk yet
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="text-center p-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto mb-2 text-slate-700">
                        <ShieldCheck size={24} />
                      </div>
                      <p className="text-xs font-mono font-bold text-slate-900">8527200481@yescred</p>
                      <p className="text-[10px] text-slate-500 mt-1">Bhardwaj & Singh Associates</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-100 rounded-xl p-3.5 inline-block max-w-sm w-full">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Chambers UPI ID</p>
                  <p className="text-base sm:text-lg font-bold text-slate-900 font-mono tracking-wider">
                    8527200481@yescred
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Pay via GPay, PhonePe, Paytm, BHIM, or any UPI App</p>
                </div>
              </div>

              {/* Transaction ID Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  UPI Transaction ID / UTR Reference Number (Optional)
                </label>
                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="Enter 12-digit UPI UTR or reference number"
                  className="w-full px-3.5 py-3 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 font-mono"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={isProcessing}
                  className="w-1/3 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center space-x-1"
                >
                  <ArrowLeft size={15} />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowConfirmModal(true)}
                  disabled={isProcessing}
                  className="w-2/3 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition-colors shadow-md flex items-center justify-center space-x-2"
                >
                  <CheckCircle2 size={16} />
                  <span>I Have Completed Payment</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation Modal for Step 2 */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-4 border border-slate-200">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center">
                <ShieldCheck size={26} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Confirm Payment Completion</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Please confirm that you have transferred <strong>₹3,500.00</strong> to <strong>8527200481@yescred</strong>. Your appointment will be scheduled and confirmed in our chambers calendar.
              </p>

              {transactionId && (
                <div className="p-2.5 bg-slate-50 rounded-lg text-xs text-slate-700 font-mono">
                  UTR Reference: {transactionId}
                </div>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleFinalBooking}
                  className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
                >
                  Confirm & Schedule
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Success Confirmation Screen */}
        {step === 3 && (
          <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden text-center p-8 sm:p-12 space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 size={44} />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Payment & Appointment Confirmed
              </span>
              <h2 className="text-3xl font-bold text-slate-900">Consultation Scheduled</h2>
              <p className="text-xs text-slate-500 font-mono">
                Booking ID: <strong className="text-slate-800">{confirmedBookingId}</strong>
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-xs text-left max-w-md mx-auto space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Matter:</span>
                <span className="font-semibold text-slate-900">{currentServiceObj.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <span className="font-semibold text-slate-900">
                  {new Date(bookingData.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} at {bookingData.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Mode:</span>
                <span className="capitalize font-semibold text-slate-900">{bookingData.mode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Client Name:</span>
                <span className="font-semibold text-slate-900">{bookingData.name}</span>
              </div>
              {attachments.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Case Documents:</span>
                  <span className="font-semibold text-emerald-700">{attachments.length} Document(s) Received</span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Our chambers team has received your consultation booking and case documents. A calendar invitation has been logged into your client portal.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Link
                to="/dashboard"
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
              >
                Go to Client Portal
              </Link>
              <Link
                to="/"
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
              >
                Return to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
