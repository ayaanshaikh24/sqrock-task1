import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toast } = useApp();

  return (
    <AnimatePresence>
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl glass-panel shadow-2xl border border-white/10 backdrop-blur-xl"
        >
          {toast.type === 'success' && <FaCheckCircle className="text-[#00E5FF] text-xl shrink-0" />}
          {toast.type === 'warning' && <FaExclamationCircle className="text-amber-400 text-xl shrink-0" />}
          {toast.type === 'info' && <FaInfoCircle className="text-[#7C4DFF] text-xl shrink-0" />}
          <span className="text-sm font-medium text-white tracking-wide">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
