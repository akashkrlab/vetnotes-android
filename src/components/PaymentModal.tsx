import React, { useState } from 'react';
import { X, ShieldCheck, Check, Sparkles, CreditCard, Smartphone, Building2, Tag } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Course } from '../types';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';

interface PaymentModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  course,
  isOpen,
  onClose,
  onSuccess
}) => {
  const { userProfile, updateStudentProfile } = useAuth();
  const { enrollInCourse } = useLearning();

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState<string>('student@okhdfcbank');
  const [couponCode, setCouponCode] = useState<string>('BVSC2026');
  const [isCouponApplied, setIsCouponApplied] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const basePrice = course.priceINR || 599;
  const discountAmount = isCouponApplied ? 100 : 0;
  const finalPrice = Math.max(0, basePrice - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'BVSC2026' || couponCode.trim().toUpperCase() === 'VETHERO') {
      setIsCouponApplied(true);
    } else {
      alert('Invalid coupon. Try BVSC2026 for ₹100 OFF!');
    }
  };

  const handleCompletePayment = async () => {
    setIsProcessing(true);

    // Simulate realistic payment gateway processing
    setTimeout(async () => {
      try {
        await enrollInCourse(course.id);
        await updateStudentProfile({
          isPremium: true
        });
        setIsProcessing(false);
        setIsSuccess(true);

        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });

        setTimeout(() => {
          onSuccess();
          onClose();
        }, 1800);
      } catch (err) {
        setIsProcessing(false);
        console.error('Enrollment error:', err);
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-4 flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider block">
              Razorpay / UPI India Gateway
            </span>
            <h3 className="text-base font-bold">Enroll in Premium BVSc Course</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Content */}
        {!isSuccess ? (
          <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
            {/* Course Summary Card */}
            <div className="flex gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-blue-700 uppercase bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200/60">
                  {course.subjectCode}
                </span>
                <h4 className="text-xs font-bold text-slate-900 truncate mt-1">{course.title}</h4>
                <p className="text-[11px] text-slate-500 truncate">{course.instructorName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-extrabold text-blue-700">₹{finalPrice}</span>
                  {course.originalPriceINR && (
                    <span className="text-xs text-slate-400 line-through">₹{course.originalPriceINR}</span>
                  )}
                  {isCouponApplied && (
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1 rounded">
                      ₹100 Coupon Applied
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Coupon Code Section */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Coupon Code"
                  className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-xl uppercase font-mono tracking-wide focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl transition"
              >
                Apply
              </button>
            </form>

            {/* Payment Method Selector */}
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-2">Select Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-center transition ${
                    paymentMethod === 'upi'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold ring-1 ring-blue-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px]">UPI / GPay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-center transition ${
                    paymentMethod === 'card'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold ring-1 ring-blue-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px]">Cards / RuPay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-center transition ${
                    paymentMethod === 'netbanking'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold ring-1 ring-blue-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-blue-600" />
                  <span className="text-[11px]">Net Banking</span>
                </button>
              </div>
            </div>

            {/* UPI Details Input */}
            {paymentMethod === 'upi' && (
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">UPI Virtual Payment Address</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                    Zero Surcharge
                  </span>
                </div>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="username@okhdfcbank"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 font-mono"
                />
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <span>Supported: Google Pay</span>
                  <span>•</span>
                  <span>PhonePe</span>
                  <span>•</span>
                  <span>Paytm UPI</span>
                </div>
              </div>
            )}

            {/* Security Guarantee */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-blue-50/50 p-2.5 rounded-xl border border-blue-100/50">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>256-bit SSL encrypted • Instant lifetime course access on Android</span>
            </div>

            {/* Submit Action */}
            <button
              onClick={handleCompletePayment}
              disabled={isProcessing}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-75 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing UPI Payment...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Pay ₹{finalPrice} & Unlock Course</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Payment Success State */
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3 animate-bounce">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-1">Payment Successful!</h4>
            <p className="text-xs text-slate-500 mb-2">
              Transaction ID: <span className="font-mono text-slate-800">TXN_VN_{Date.now().toString().slice(-6)}</span>
            </p>
            <p className="text-xs text-slate-600">
              "{course.title}" is now unlocked in your VetNotes account. Enjoy learning!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
