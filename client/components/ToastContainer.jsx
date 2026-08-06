import { FiCheckCircle, FiInfo, FiX, FiXCircle } from 'react-icons/fi';
import { useToast } from '../context/ToastContext.jsx';

const icons = {
  success: FiCheckCircle,
  error: FiXCircle,
  info: FiInfo,
};

const styles = {
  success: 'border-emerald-300/40 bg-emerald-500/20',
  error: 'border-rose-300/40 bg-rose-500/25',
  info: 'border-sky-300/40 bg-sky-500/20',
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div
      className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || FiInfo;
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto glass-panel animate-fade-in-up flex items-start gap-3 rounded-xl border p-3 text-white ${
              styles[toast.type] || styles.info
            }`}
          >
            <Icon className="mt-0.5 shrink-0 text-lg" aria-hidden />
            <p className="flex-1 text-sm">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="rounded p-1 hover:bg-white/10"
              aria-label="Dismiss notification"
            >
              <FiX />
            </button>
          </div>
        );
      })}
    </div>
  );
}
