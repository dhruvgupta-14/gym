import { useCallback, useState } from "react";
import { Check, KeyRound, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import AccountLayout from "@/shared/AccountLayout";
import PasswordInput from "@/shared/PasswordInput";
import Toast from "@/shared/Toast";
import { cn } from "@/lib/utils";

const requirements = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "An uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "A number", test: (p) => /\d/.test(p) },
  { label: "A special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

const strengthLabels = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["bg-red-500", "bg-red-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];

const ChangePassword = () => {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);

  const score = requirements.filter((r) => r.test(next)).length;
  const mismatch = confirm.length > 0 && next !== confirm;
  const canSubmit = current && score >= 3 && next === confirm && !saving;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSaving(true);
    // No backend yet — simulate a request.
    setTimeout(() => {
      setSaving(false);
      setCurrent("");
      setNext("");
      setConfirm("");
      setToast("Password updated successfully.");
    }, 900);
  };

  return (
    <AccountLayout title="Change Password" subtitle="Choose a strong password you don't use elsewhere.">
      <form onSubmit={handleSubmit} className="card-surface max-w-2xl p-5 sm:p-8">
        <div className="flex items-center gap-4 border-b pb-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
            <KeyRound className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl font-bold">Update your password</h2>
            <p className="text-sm text-muted-foreground">You&apos;ll stay logged in on this device.</p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor="current" className="form-label">Current password</label>
            <PasswordInput id="current" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} />
          </div>

          <div>
            <label htmlFor="new" className="form-label">New password</label>
            <PasswordInput id="new" autoComplete="new-password" required value={next} onChange={(e) => setNext(e.target.value)} />

            {/* Strength meter */}
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {requirements.map((_, i) => (
                <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn("h-full rounded-full transition-all duration-500", strengthColors[score])}
                    style={{ width: i < score ? "100%" : "0%" }}
                  />
                </div>
              ))}
            </div>
            {next && <p className="mt-1.5 text-xs font-medium text-muted-foreground">Strength: {strengthLabels[score]}</p>}

            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {requirements.map(({ label, test }) => {
                const ok = test(next);
                return (
                  <li key={label} className={cn("flex items-center gap-2 text-xs transition-colors duration-300", ok ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground")}>
                    {ok ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <label htmlFor="confirm" className="form-label">Confirm new password</label>
            <PasswordInput
              id="confirm"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={mismatch}
              className={mismatch ? "border-destructive focus:border-destructive focus:ring-destructive/15" : undefined}
            />
            {mismatch && <p className="mt-1.5 animate-fade-in text-xs font-medium text-destructive">Passwords don&apos;t match.</p>}
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t pt-6">
          <Button type="submit" disabled={!canSubmit} className="h-10 rounded-lg px-6 font-semibold shadow-md shadow-brand-500/30 transition-all hover:-translate-y-0.5">
            {saving && <Loader2 className="animate-spin" />}
            {saving ? "Updating…" : "Update password"}
          </Button>
        </div>
      </form>
      <Toast message={toast} onClose={closeToast} />
    </AccountLayout>
  );
};

export default ChangePassword;
