import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

/** Minimal self-dismissing toast. Render conditionally with a message. */
const Toast = ({ message, onClose, duration = 3500 }) => {
  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(id);
  }, [message, onClose, duration]);

  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-[200] flex max-w-sm animate-fade-up items-start gap-3 rounded-xl border bg-card p-4 pr-10 text-sm shadow-2xl shadow-black/10"
    >
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
      <p className="text-card-foreground">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss"
        className="absolute right-3 top-3 rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
