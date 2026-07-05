import React from 'react';
import { motion } from 'framer-motion';
import type { Customer } from '../types';
import { Mail, Phone, Wallet, AlertCircle, RefreshCw, ArrowLeft, CreditCard, User, ShieldCheck, Zap } from 'lucide-react';

interface CustomerScreenProps {
  customer: Customer | null;
  onMakePayment: () => void;
  onBack: () => void;
  errorMsg: string | null;
}

export const CustomerScreen: React.FC<CustomerScreenProps> = ({
  customer,
  onMakePayment,
  onBack,
  errorMsg,
}) => {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS' }).format(val);

  // ── Error state ──
  if (errorMsg || !customer) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="min-h-screen flex"
        style={{ background: '#f8fafc' }}
      >
        <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
            className="w-full max-w-sm"
          >
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Customer not found. 🔍</h2>
              <p className="text-slate-500 mt-2.5 text-sm leading-relaxed">
                {errorMsg || 'No record matched the ID you provided.'}
              </p>
            </div>
            <button
              onClick={onBack}
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 text-white font-bold rounded-2xl transition-all duration-200 text-sm"
              style={{
                background: 'linear-gradient(135deg, #be123c, #9f1239)',
                boxShadow: '0 8px 28px rgba(190,18,60,0.32)',
              }}
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // ── Active customer ──
  const initials = customer.name.split(' ').map(n => n[0]).join('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen flex"
      style={{ background: '#f8fafc' }}
    >
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-sm"
        >
          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Account Details 👤
            </h2>
            <p className="text-slate-500 mt-2.5 text-sm leading-relaxed">
              Confirm the information below before proceeding to payment.
            </p>
          </div>

          {/* Contact info fields (read-only styled like a form) */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-400" />
                </div>
                <div className="w-full pl-11 pr-4 py-3.5 bg-slate-100 border-2 border-slate-200 rounded-2xl text-slate-700 text-sm font-medium cursor-default select-all">
                  {customer.name}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-400" />
                </div>
                <div className="w-full pl-11 pr-4 py-3.5 bg-slate-100 border-2 border-slate-200 rounded-2xl text-slate-700 text-sm font-medium cursor-default select-all">
                  {customer.email}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="h-4 w-4 text-slate-400" />
                </div>
                <div className="w-full pl-11 pr-4 py-3.5 bg-slate-100 border-2 border-slate-200 rounded-2xl text-slate-700 text-sm font-medium cursor-default select-all">
                  {customer.phone}
                </div>
              </div>
            </div>
          </div>

          {/* Financial summary */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-4 rounded-2xl border-2 border-slate-200 bg-white">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Wallet className="h-4 w-4 text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Balance</span>
              </div>
              <p className="text-base font-extrabold text-slate-800">{formatCurrency(customer.balance)}</p>
            </div>
            <div className="p-4 rounded-2xl border-2 border-red-100 bg-red-50/40">
              <div className="flex items-center gap-1.5 mb-1">
                <CreditCard className="h-4 w-4 text-red-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-500">Owed</span>
              </div>
              <p className="text-base font-extrabold text-red-600">{formatCurrency(customer.amountOwed)}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <motion.button
              onClick={onMakePayment}
              disabled={customer.amountOwed <= 0}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 text-white font-bold rounded-2xl transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none text-sm"
              style={{
                background: 'linear-gradient(135deg, #1d4ed8, #6366f1)',
                boxShadow: '0 8px 28px rgba(29,78,216,0.32)',
              }}
            >
              Make Payment
            </motion.button>

            <button
              onClick={onBack}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-600 hover:text-slate-800 font-bold rounded-2xl border-2 border-slate-200 transition-all duration-200 text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </div>

          {/* Footer */}
          <div className="mt-10 flex items-center justify-center gap-5 text-[11px] text-slate-400 font-medium flex-wrap">
            <div className="w-px h-3 bg-slate-200" />
            <span>© 2026 PayPortal</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
