import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts } = useStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex max-w-[340px] flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-[4px] border px-4 py-3 text-[13px] font-medium shadow-lg ${
              toast.tone === 'error'
                ? 'border-red-300 bg-[#FCFBF9] text-red-900'
                : toast.tone === 'success'
                ? 'border-[#9E6B40] bg-[#1C1A17] text-[#FCFBF9]'
                : 'border-[#D6CFC3] bg-[#FCFBF9] text-[#1C1A17]'
            }`}
          >
            {toast.tone === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            ) : toast.tone === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4A373]" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-[#9E6B40]" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
