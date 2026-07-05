import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, User, Shield, Zap, Smartphone, CheckCircle } from 'lucide-react';

interface WelcomeScreenProps {
  onSubmit: (id: string) => void;
  isLoading: boolean;
}

const features = [
  {
    icon: Zap,
    label: 'Real-Time Settlement',
    desc: 'Funds are confirmed and recorded in under 2 seconds — no waiting, no chasing.',
  },
  {
    icon: Shield,
    label: 'Enterprise-Grade Security',
    desc: 'Every transaction is protected by 256-bit SSL encryption and PCI-DSS compliance.',
  },
  {
    icon: Smartphone,
    label: 'All Networks Accepted',
    desc: 'MTN, Vodafone, AirtelTigo — collect from any mobile money wallet, seamlessly.',
  },
];

const stats = [
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSubmit, isLoading }) => {
  const [idNumber, setIdNumber] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedId = idNumber.trim();
    if (!trimmedId) {
      setError('Please enter a Customer ID to continue.');
      return;
    }
    setError(null);
    onSubmit(trimmedId);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      // Stacks vertically on mobile, side-by-side on desktop
      className="min-h-screen flex flex-col lg:flex-row"
    >
      {/* ══════════════════════════════════════
          LEFT PANEL — shown on ALL screen sizes
          Mobile: compact hero banner (top)
          Desktop: full-height side panel (left)
      ══════════════════════════════════════ */}
      <div
        className="w-full lg:w-[55%] relative flex-shrink-0 overflow-hidden flex flex-col"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%)',
          // On mobile: auto height so content fits; on desktop: full viewport height handled by flex
          minHeight: 'auto',
        }}
      >
        {/* Decorative glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.18) 0%, transparent 65%)', transform: 'translate(25%, -35%)' }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.14) 0%, transparent 65%)', transform: 'translate(-30%, 30%)' }} />
        <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)', transform: 'translate(-50%, -50%)' }} />

        {/* ── MOBILE layout: compact, horizontal ── */}
        <div className="lg:hidden relative z-10 px-6 py-8">
          {/* Logo row */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-2.5 mb-6"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">PayPortal</span>
            <span className="text-white font-extrabold text-lg tracking-tight"></span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <h1 className="text-white font-extrabold text-2xl leading-snug mb-3">
              Collect payments from{' '}
              <span style={{ background: 'linear-gradient(90deg, #93c5fd, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                any wallet, any network.
              </span>
            </h1>
            <p className="text-blue-200 text-sm leading-relaxed" style={{ opacity: 0.8 }}>
              Your all-in-one merchant dashboard for fast, secure, and hassle-free mobile money collection in Ghana.
            </p>
          </motion.div>

          {/* Mobile stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex gap-6 mt-6 pb-2"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-white font-extrabold text-xl">{s.value}</div>
                <div className="text-blue-300 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Mobile: compact feature chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-2 mt-5"
          >
            {features.map((f) => (
              <div key={f.label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-blue-200 font-medium"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <f.icon className="w-3.5 h-3.5 text-blue-300" />
                {f.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── DESKTOP layout: full-height panel ── */}
        <div className="hidden lg:flex flex-col justify-between flex-1 p-14 relative z-10">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight">PayPortal</span>
          </motion.div>

          {/* Hero copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <h1 className="text-white font-extrabold leading-[1.08] mb-6"
              style={{ fontSize: 'clamp(2.4rem, 3.5vw, 3.6rem)' }}>
              Collect payments<br />
              from{' '}
              <span style={{ background: 'linear-gradient(90deg, #93c5fd, #c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                any wallet,
              </span>
              <br />
              <span style={{ background: 'linear-gradient(90deg, #c4b5fd, #f9a8d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                any network.
              </span>
            </h1>
            <p className="text-blue-200 text-[1.05rem] leading-relaxed max-w-[420px]" style={{ opacity: 0.82 }}>
              PayPortal gives merchants a single, powerful dashboard to accept mobile money from any Ghanaian network — with real-time confirmation, zero friction, and complete peace of mind.
            </p>

            {/* Stats */}
            <div className="flex gap-12 mt-10">
              {stats.map((s, i) => (
                <motion.div key={s.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.1 }}
                >
                  <div className="text-white font-extrabold text-[2rem]">{s.value}</div>
                  <div className="text-blue-300 text-sm mt-0.5 font-medium">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            {features.map((f, i) => (
              <motion.div key={f.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.72 + i * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <f.icon className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{f.label}</div>
                  <div className="text-blue-300 text-xs mt-0.5 leading-relaxed" style={{ opacity: 0.72 }}>{f.desc}</div>
                </div>
              </motion.div>
            ))}

          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          RIGHT PANEL — Form (all screen sizes)
      ══════════════════════════════════════ */}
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
          {/* Greeting */}
          <div className="mb-9">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Welcome back. 👋
            </h2>
            <p className="text-slate-500 mt-2.5 text-sm leading-relaxed">
              Enter your assigned Customer ID below. We'll pull up your account details so you can review your balance and initiate a payment instantly.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Customer ID field */}
            <div>
              <label
                htmlFor="id-number"
                className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"
              >
                Customer ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  id="id-number"
                  type="text"
                  value={idNumber}
                  onChange={(e) => {
                    setIdNumber(e.target.value);
                    if (e.target.value.trim()) setError(null);
                  }}
                  disabled={isLoading}
                  placeholder="e.g. CUS001"
                  autoComplete="off"
                  style={{
                    borderColor: error ? '#f87171' : '#e2e8f0',
                    boxShadow: error ? '0 0 0 3px rgba(248,113,113,0.15)' : 'none',
                  }}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border-2 rounded-2xl text-slate-800 placeholder-slate-300 focus:outline-none transition-all duration-200 text-sm font-medium"
                  onFocus={(e) => {
                    if (!error) {
                      e.target.style.borderColor = '#3b82f6';
                      e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.15)';
                    }
                  }}
                  onBlur={(e) => {
                    if (!error) {
                      e.target.style.borderColor = '#e2e8f0';
                      e.target.style.boxShadow = 'none';
                    }
                  }}
                />
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-xs font-semibold text-red-500 flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block flex-shrink-0" />
                  {error}
                </motion.p>
              )}
            </div>

            {/* Demo hint */}
            <div
              className="rounded-xl px-4 py-3 text-xs text-slate-500 flex items-start gap-2.5"
              style={{ background: '#eff6ff', border: '1px solid #dbeafe' }}
            >
              <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span>
                Demo accounts available:{' '}
                {['CUS001', 'CUS002', 'CUS003'].map((id, i, arr) => (
                  <span key={id}>
                    <strong
                      className="font-bold text-blue-600 cursor-pointer hover:underline"
                      onClick={() => { setIdNumber(id); setError(null); }}
                    >
                      {id}
                    </strong>
                    {i < arr.length - 1 ? ', ' : ''}
                  </span>
                ))}
                {' '}— click any to auto-fill.
              </span>
            </div>

            {/* CTA Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 text-white font-bold rounded-2xl transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none group text-sm"
              style={{
                background: 'linear-gradient(135deg, #1d4ed8, #6366f1)',
                boxShadow: '0 8px 28px rgba(29,78,216,0.32)',
              }}
            >
              {isLoading ? (
                <div className="flex items-center gap-2.5">
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Looking up account...</span>
                </div>
              ) : (
                <>
                  <span>Look Up Account</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </motion.button>
          </form>

          {/* Footer trust badges */}
          <div className="mt-10 flex items-center justify-center gap-5 text-[11px] text-slate-400 font-medium flex-wrap">
            <div className="w-px h-3 bg-slate-200" />
            <span>© 2026 PayPortal</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
