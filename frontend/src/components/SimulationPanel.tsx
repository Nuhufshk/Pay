import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Check, RefreshCw } from 'lucide-react';

export interface SimOptions {
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  failureReason: 'Insufficient funds' | 'Network error' | 'Invalid number';
}

interface SimulationPanelProps {
  options: SimOptions;
  onChange: (options: SimOptions) => void;
  onResetDb: () => Promise<void>;
  isResetting: boolean;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
  options,
  onChange,
  onResetDb,
  isResetting,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleStatusChange = (status: 'SUCCESS' | 'FAILED' | 'PENDING') => {
    onChange({ ...options, status });
  };

  const handleReasonChange = (failureReason: 'Insufficient funds' | 'Network error' | 'Invalid number') => {
    onChange({ ...options, failureReason });
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-slate-900 text-white rounded-2xl shadow-xl hover:bg-slate-800 transition-all active:scale-[0.98] border border-slate-700/50 cursor-pointer"
      >
        <Settings className={`h-4.5 w-4.5 ${isOpen ? 'rotate-90' : ''} transition-transform duration-300 text-blue-400`} />
        <span className="text-xs font-bold uppercase tracking-wider">Simulation settings</span>
      </button>

      {/* Floating Panel Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="absolute bottom-16 left-0 w-80 bg-white rounded-3xl border border-slate-100 shadow-2xl p-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Simulation Panel</h4>
                <p className="text-[10px] text-slate-400 font-medium">Control the mock server's output</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Payment Outcome Options */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Transaction Outcome
                </label>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-50 rounded-xl border border-slate-100">
                  {(['SUCCESS', 'FAILED', 'PENDING'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleStatusChange(s)}
                      className={`py-2 px-1 text-[10px] font-extrabold rounded-lg transition-all ${
                        options.status === s
                          ? 'bg-white text-slate-800 shadow-sm border border-slate-100'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conditionally Render Failure Reason selector */}
              <AnimatePresence mode="wait">
                {options.status === 'FAILED' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Failure Reason
                    </label>
                    <div className="flex flex-col gap-1">
                      {([
                        'Insufficient funds',
                        'Network error',
                        'Invalid number',
                      ] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => handleReasonChange(r)}
                          className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold border transition-all text-left ${
                            options.failureReason === r
                              ? 'bg-rose-50/50 border-rose-200 text-rose-700'
                              : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{r}</span>
                          {options.failureReason === r && (
                            <Check className="h-3.5 w-3.5 text-rose-500" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Reset In-Memory Database State */}
              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={onResetDb}
                  disabled={isResetting}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-4 bg-slate-50 hover:bg-slate-100 active:scale-[0.98] border border-slate-200 text-slate-600 hover:text-slate-800 text-xs font-bold rounded-xl transition-all duration-200 disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isResetting ? 'animate-spin' : ''}`} />
                  <span>Reset Mock Accounts</span>
                </button>
              </div>

              {/* Demo Accounts List Info */}
              <div className="p-3 bg-blue-50/30 border border-blue-100/30 rounded-2xl text-[10px] text-slate-500 leading-normal space-y-1">
                <p className="font-bold text-blue-600">Sample Accounts for Testing:</p>
                <div className="grid grid-cols-2 gap-x-2">
                  <div>• <span className="font-semibold text-slate-700">CUS001</span> (John Doe)</div>
                  <div>• <span className="font-semibold text-slate-700">CUS002</span> (Jane Smith)</div>
                  <div>• <span className="font-semibold text-slate-700">CUS003</span> (Kwame M.)</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
