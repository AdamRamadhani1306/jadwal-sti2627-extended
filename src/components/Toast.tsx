import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface ToastState {
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const toneClasses =
    toast.tone === 'error'
      ? 'border-rose-400/35 bg-rose-950/90 text-rose-100'
      : toast.tone === 'success'
      ? 'border-emerald-400/35 bg-emerald-950/90 text-emerald-100'
      : 'border-[#5b8cff]/35 bg-[#0b1120]/95 text-slate-100';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-modal fixed right-4 bottom-4 z-[60] flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl ${toneClasses}`}
    >
      {toast.tone === 'error' ? (
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
      )}
      <span className="leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="ml-1 rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
