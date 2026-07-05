import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Customer } from '../types';
import { Phone, DollarSign, ArrowLeft, ShieldCheck, Check, DollarSign as Dollar, AlertCircle, CreditCard, Lock } from 'lucide-react';

interface PaymentScreenProps {
  customer: Customer;
  onConfirm: (momoNumber: string, amount: number) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  customer,
  onConfirm,
  onCancel,
  isLoading,
}) => {
  const [momoNumber, setMomoNumber] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [isFullPayment, setIsFullPayment] = useState(false);
  const [errors, setErrors] = useState<{ momoNumber?: string; amount?: string }>({});
  const [detectedOperator, setDetectedOperator] = useState<string | null>(null);

  // Auto detect mobile money network operator based on prefix in Ghana
  useEffect(() => {
    const cleanNum = momoNumber.replace(/\D/g, '');
    if (cleanNum.length >= 3) {
      const prefix = cleanNum.substring(0, 3);
      if (['024', '054', '055', '059', '025'].includes(prefix)) {
        setDetectedOperator('MTN Mobile Money');
      } else if (['020', '050'].includes(prefix)) {
        setDetectedOperator('Telecel Cash (Vodafone)');
      } else if (['026', '056', '027', '057', '053'].includes(prefix)) {
        setDetectedOperator('AirtelTigo Money');
      } else {
        setDetectedOperator(null);
      }
    } else {
      setDetectedOperator(null);
    }
  }, [momoNumber]);

  const handleFullPaymentToggle = () => {
    const newVal = !isFullPayment;
    setIsFullPayment(newVal);
    if (newVal) {
      setAmount(customer.amountOwed.toString());
      if (errors.amount) {
        setErrors(prev => ({ ...prev, amount: undefined }));
      }
    } else {
      setAmount('');
    }
  };

  const handleAmountChange = (val: string) => {
    setAmount(val);
    const parsedVal = parseFloat(val);
    if (parsedVal === customer.amountOwed) {
      setIsFullPayment(true);
    } else {
      setIsFullPayment(false);
    }

    if (errors.amount) {
      setErrors(prev => ({ ...prev, amount: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const tempErrors: { momoNumber?: string; amount?: string } = {};
    let isValid = true;

    const cleanPhone = momoNumber.trim().replace(/\D/g, '');
    const ghanaPhoneRegex = /^(02|03|05)\d{8}$/;

    if (!momoNumber.trim()) {
      tempErrors.momoNumber = 'Mobile Money number is required.';
      isValid = false;
    } else if (!ghanaPhoneRegex.test(cleanPhone)) {
      tempErrors.momoNumber = 'Invalid format. Must be a 10-digit number starting with 02, 03, or 05.';
      isValid = false;
    }

    const parsedAmount = parseFloat(amount);
    if (!amount.trim()) {
      tempErrors.amount = 'Payment amount is required.';
      isValid = false;
    } else if (isNaN(parsedAmount) || parsedAmount <= 0) {
      tempErrors.amount = 'Amount must be greater than 0.';
      isValid = false;
    } else if (parsedAmount > customer.amountOwed) {
      tempErrors.amount = `Amount cannot exceed GHS ${customer.amountOwed.toFixed(2)}.`;
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onConfirm(momoNumber.trim(), parseFloat(amount));
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS',
    }).format(val);
  };

  const initials = customer.name.split(' ').map(n => n[0]).join('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen flex flex-col lg:flex-row"
    >
      {/* ── LEFT PANEL ── */}
      <div
        className="w-full lg:w-[45%] relative flex-shrink-0 overflow-hidden flex flex-col"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%)' }}
      >
        {/* Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.18) 0%, transparent 65%)', transform: 'translate(25%, -35%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.14) 0%, transparent 65%)', transform: 'translate(-30%, 30%)' }} />

        {/* Mobile layout */}
        <div className="lg:hidden relative z-10 px-6 py-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">PayPortal</span>
          </div>

          <h1 className="text-white font-extrabold text-2xl leading-snug mb-2">Secure Checkout</h1>
          <p className="text-blue-200 text-sm mb-6" style={{ opacity: 0.8 }}>
            Complete your payment for {customer.name}.
          </p>

          <div className="p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <div className="text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-1">Outstanding Balance</div>
            <div className="text-white font-extrabold text-2xl">{formatCurrency(customer.amountOwed)}</div>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:flex flex-col justify-between flex-1 p-14 relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight">PayPortal</span>
          </div>

          {/* Hero copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <Lock className="w-8 h-8 text-white" />
            </div>

            <h1 className="text-white font-extrabold leading-tight mb-4"
              style={{ fontSize: 'clamp(2.4rem, 3.5vw, 3.6rem)' }}>
              Secure<br />
              <span style={{ background: 'linear-gradient(90deg, #93c5fd, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Checkout.
              </span>
            </h1>
            <p className="text-blue-200 text-base leading-relaxed max-w-[420px] mb-8" style={{ opacity: 0.82 }}>
              You are initiating a payment for <strong>{customer.name}</strong> (ID: {customer.id}). Please enter the mobile money details to proceed.
            </p>

            <div className="p-6 rounded-3xl inline-block min-w-[280px]" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}>
              <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-2">Outstanding Balance</div>
              <div className="text-white font-extrabold text-4xl">{formatCurrency(customer.amountOwed)}</div>
            </div>
          </motion.div>

          {/* Feature list */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-2 text-blue-200 text-sm font-medium"
          >
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            256-bit SSL encrypted connection
          </motion.div>
        </div>
      </div>

      {/* ── RIGHT PANEL — Form ── */}
      <div
        className="flex-1 flex flex-col justify-center items-center px-6 py-12 lg:py-0 lg:px-12 relative"
        style={{ background: '#f8fafc' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-sm"
        >
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Payment Details 💳
            </h2>
            <p className="text-slate-500 mt-2.5 text-sm leading-relaxed">
              Enter the payer's mobile money wallet information.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* MoMo Number Field */}
            <div>
              <label htmlFor="momo-number" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Mobile Money Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <input
                  id="momo-number"
                  type="text"
                  value={momoNumber}
                  onChange={(e) => {
                    setMomoNumber(e.target.value);
                    if (errors.momoNumber) setErrors(prev => ({ ...prev, momoNumber: undefined }));
                  }}
                  disabled={isLoading}
                  placeholder="e.g. 0241234567"
                  className={`w-full pl-11 pr-4 py-3.5 bg-white border-2 rounded-2xl text-slate-800 placeholder-slate-300 focus:outline-none transition-all duration-200 text-sm font-medium ${errors.momoNumber ? 'border-red-400 shadow-[0_0_0_3px_rgba(248,113,113,0.15)]' : 'border-slate-200 focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
                    }`}
                />
              </div>

              {/* Detected Network Label */}
              {detectedOperator && !errors.momoNumber && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600 font-bold"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{detectedOperator}</span>
                </motion.div>
              )}

              {errors.momoNumber && (
                <p className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  {errors.momoNumber}
                </p>
              )}
            </div>

            {/* Amount Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="amount" className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Amount (GHS)
                </label>

                {/* Full Payment toggle */}
                <button
                  type="button"
                  onClick={handleFullPaymentToggle}
                  disabled={isLoading}
                  className={`flex items-center gap-1 py-1 px-2.5 rounded-full text-[10px] font-bold border-2 transition-all duration-200 ${isFullPayment
                      ? 'bg-blue-50 border-blue-200 text-blue-600'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                >
                  {isFullPayment && <Check className="h-3 w-3" />}
                  <span>Full Payment</span>
                </button>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <DollarSign className="h-4.5 w-4.5" />
                </div>
                <input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  disabled={isLoading || isFullPayment}
                  placeholder="0.00"
                  className={`w-full pl-11 pr-4 py-3.5 bg-white border-2 rounded-2xl text-slate-800 placeholder-slate-300 focus:outline-none transition-all duration-200 text-sm font-medium disabled:bg-slate-50 disabled:text-slate-500 ${errors.amount ? 'border-red-400 shadow-[0_0_0_3px_rgba(248,113,113,0.15)]' : 'border-slate-200 focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.15)]'
                    }`}
                />
              </div>

              {errors.amount && (
                <p className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  {errors.amount}
                </p>
              )}
            </div>

            {/* Security badge */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-blue-50/80 border border-blue-100 text-slate-600 text-xs leading-relaxed">
              <ShieldCheck className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <span>Make sure the customer has their phone ready to authorize the prompt once you confirm this payment.</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 pt-4">
              <motion.button
                type="submit"
                disabled={isLoading}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 text-white font-bold rounded-2xl transition-all duration-200 text-sm disabled:opacity-50 disabled:pointer-events-none group"
                style={{
                  background: 'linear-gradient(135deg, #1d4ed8, #6366f1)',
                  boxShadow: '0 8px 28px rgba(29,78,216,0.32)',
                }}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Processing...</span>
                  </div>
                ) : (
                  <span>Confirm Payment</span>
                )}
              </motion.button>

              <button
                type="button"
                onClick={onCancel}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-600 hover:text-slate-800 font-bold rounded-2xl border-2 border-slate-200 transition-all duration-200 disabled:opacity-50 text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Cancel</span>
              </button>
            </div>
          </form>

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
