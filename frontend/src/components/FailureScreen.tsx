import React from 'react';
import { motion } from 'framer-motion';
import { X, WifiOff, ShieldAlert, AlertTriangle, RefreshCw } from 'lucide-react';
import type { PaymentResult } from '../types';

interface FailureScreenProps {
  paymentResult: PaymentResult | null;
  onTryAgain: () => void;
}

export const FailureScreen: React.FC<FailureScreenProps> = ({ paymentResult, onTryAgain }) => {
  const reason = paymentResult?.reason || 'Unknown error occurred';

  // Choose appropriate icon & helper description based on the failure reason
  const getReasonMeta = (errReason: string) => {
    const r = errReason.toLowerCase();
    if (r.includes('network') || r.includes('connection')) {
      return {
        icon: <WifiOff className="h-10 w-10 text-rose-500" />,
        title: 'Connection Lost',
        description: 'A temporary network interruption occurred. Please check your internet connectivity and try again.',
      };
    } else if (r.includes('insufficient') || r.includes('balance') || r.includes('funds')) {
      return {
        icon: <ShieldAlert className="h-10 w-10 text-rose-500" />,
        title: 'Insufficient Funds',
        description: 'Your mobile wallet does not have enough funds to cover the transaction. Please top up your wallet and try again.',
      };
    } else if (r.includes('number') || r.includes('invalid') || r.includes('phone') || r.includes('format')) {
      return {
        icon: <AlertTriangle className="h-10 w-10 text-rose-500" />,
        title: 'Invalid Wallet Number',
        description: 'The mobile money number is invalid or not registered on the chosen network operator. Please double check the digits.',
      };
    }
    
    // Default error representation
    return {
      icon: <X className="h-10 w-10 text-rose-500" />,
      title: 'Transaction Declined',
      description: 'Your payment provider declined this transaction. Please contact your mobile network carrier for assistance.',
    };
  };

  const meta = getReasonMeta(reason);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 text-center relative overflow-hidden"
    >
      {/* Red accent line */}
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-rose-500 to-red-600" />

      {/* Error Icon container */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-rose-50 text-rose-500 border border-rose-100 shadow-lg shadow-rose-500/10 mb-6"
      >
        {meta.icon}
      </motion.div>

      <h2 className="text-2xl font-bold text-slate-800">Payment Failed</h2>
      <p className="mt-2 text-sm text-slate-500">
        We could not process your payment.
      </p>

      {/* Error Details Card */}
      <div className="mt-8 p-5 rounded-2xl bg-rose-50/20 border border-rose-100/50 text-left">
        <h3 className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">
          {meta.title}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          {meta.description}
        </p>

        {paymentResult?.reference && (
          <div className="mt-4 pt-3 border-t border-rose-100/30 flex justify-between items-center text-[10px] text-slate-400 font-mono">
            <span>REF: {paymentResult.reference}</span>
            <span>STATUS: FAILED</span>
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="mt-8">
        <button
          onClick={onTryAgain}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 active:scale-[0.98] text-white font-bold rounded-2xl transition-all duration-200 shadow-lg shadow-rose-500/20 group"
        >
          <RefreshCw className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
          <span>Try Again</span>
        </button>
      </div>
    </motion.div>
  );
};
