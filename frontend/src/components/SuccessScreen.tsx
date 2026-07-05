import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Calendar, CreditCard, Hash, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { PaymentResult } from '../types';

interface SuccessScreenProps {
  paymentResult: PaymentResult;
  onDone: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ paymentResult, onDone }) => {
  
  // Fire confetti upon load
  useEffect(() => {
    // Standard pop
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Side bursts
    const end = Date.now() + (1.5 * 1000);
    const colors = ['#3b82f6', '#6366f1', '#10b981'];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS',
    }).format(val);
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleString('en-GH', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return new Date().toLocaleString();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 text-center relative overflow-hidden"
    >
      {/* Decorative success color elements */}
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-emerald-400 to-teal-500" />
      
      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 shadow-lg shadow-emerald-500/10 mb-6"
      >
        <Check className="h-10 w-10 stroke-[3px]" />
      </motion.div>

      <h2 className="text-2xl font-bold text-slate-800">Payment Successful</h2>
      <p className="mt-2 text-sm text-slate-500 max-w-xs mx-auto">
        Your payment has been completed successfully. A receipt has been sent to your registered email.
      </p>

      {/* Transaction Summary Card */}
      <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-100 text-left space-y-3.5">
        <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-2.5">
          <span className="font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Hash className="h-3.5 w-3.5" /> Reference
          </span>
          <span className="font-mono font-bold text-slate-700 bg-slate-200/50 px-2 py-0.5 rounded text-[11px]">
            {paymentResult.reference}
          </span>
        </div>

        <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-2.5">
          <span className="font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <CreditCard className="h-3.5 w-3.5" /> Amount Paid
          </span>
          <span className="font-bold text-emerald-600 text-sm">
            {formatCurrency(paymentResult.amount)}
          </span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> Date & Time
          </span>
          <span className="font-semibold text-slate-700">
            {formatDate(paymentResult.timestamp)}
          </span>
        </div>
      </div>

      {/* Done Button */}
      <div className="mt-8">
        <button
          onClick={onDone}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 active:scale-[0.98] text-white font-bold rounded-2xl transition-all duration-200 shadow-lg shadow-emerald-500/25 group"
        >
          <span>Done</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};
