import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiInfo, FiX, FiXCircle } from 'react-icons/fi';
import { useToast } from '../context/ToastContext.jsx';

const icons = {
  success: FiCheckCircle,
  error:   FiXCircle,
  info:    FiInfo,
};

const toastStyles = {
  success: { border: 'rgba(34,197,94,0.4)',   bg: 'rgba(34,197,94,0.15)',  icon: '#22c55e' },
  error:   { border: 'rgba(239,68,68,0.4)',   bg: 'rgba(239,68,68,0.2)',   icon: '#ef4444' },
  info:    { border: 'rgba(56,189,248,0.4)',  bg: 'rgba(56,189,248,0.15)', icon: '#38bdf8' },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div
      className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = icons[toast.type] ?? FiInfo;
          const s = toastStyles[toast.type] ?? toastStyles.info;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0,  scale: 1 }}
              exit={{  opacity: 0, x: 60,  scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="pointer-events-auto glass-panel flex items-start gap-3 rounded-xl p-3 text-sm"
              style={{ border: `1px solid ${s.border}`, background: s.bg, backdropFilter: 'blur(20px)' }}
            >
              <Icon size={18} style={{ color: s.icon, marginTop: 1, flexShrink: 0 }} />
              <p className="flex-1 leading-snug" style={{ color: 'var(--text-primary)' }}>
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="rounded-lg p-1 transition-colors"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Dismiss notification"
              >
                <FiX size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
