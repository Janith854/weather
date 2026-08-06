export default function Loader({ fullScreen = false, message = 'Loading...' }) {
  const wrapper = fullScreen
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm'
    : 'flex items-center justify-center py-12';

  return (
    <div className={wrapper} role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white" />
        <p className="text-sm font-medium text-white">{message}</p>
      </div>
    </div>
  );
}
