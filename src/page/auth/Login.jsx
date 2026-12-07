import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import PasswordInput from "@/shared/PasswordInput";
import Toast from "@/shared/Toast";
import AuthShell from "./AuthShell";

// Set VITE_RECAPTCHA_SITE_KEY in a .env file to enable the CAPTCHA.
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

const Login = () => {
  const [captchaValue, setCaptchaValue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (RECAPTCHA_SITE_KEY && !captchaValue) {
      setError("Please complete the CAPTCHA.");
      return;
    }
    setError("");
    setLoading(true);
    // No backend yet — simulate a request.
    setTimeout(() => {
      setLoading(false);
      setToast("Demo mode: authentication isn't connected to a backend yet.");
    }, 900);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to book your next workout slot"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-semibold text-brand-500 hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@kgpian.iitkgp.ac.in"
            autoComplete="email"
            required
            className="form-field"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-foreground/80">
              Password
            </label>
            <button
              type="button"
              className="text-xs font-medium text-brand-500 hover:underline"
              onClick={() => setToast("Password reset isn't available in the demo yet.")}
            >
              Forgot password?
            </button>
          </div>
          <PasswordInput
            id="password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" name="remember" className="h-4 w-4 rounded accent-brand-500" />
          Remember me
        </label>

        {RECAPTCHA_SITE_KEY && (
          <div className="flex justify-center">
            <ReCAPTCHA sitekey={RECAPTCHA_SITE_KEY} onChange={setCaptchaValue} />
          </div>
        )}

        {error && <p className="animate-fade-in text-sm font-medium text-destructive">{error}</p>}

        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="h-11 w-full rounded-lg text-base font-semibold shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5"
        >
          {loading ? <Loader2 className="animate-spin" /> : <LogIn />}
          {loading ? "Logging in…" : "Login"}
        </Button>
      </form>
      <Toast message={toast} onClose={closeToast} />
    </AuthShell>
  );
};

export default Login;
