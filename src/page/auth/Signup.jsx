import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Loader2, UserPlus } from "lucide-react";
import profile from "@/assets/profile-icon-design-free-vector-removebg-preview.png";
import { Button } from "@/components/ui/button";
import PasswordInput from "@/shared/PasswordInput";
import Toast from "@/shared/Toast";
import { categories, genders } from "@/data/profileOptions";
import AuthShell from "./AuthShell";

const Signup = () => {
  const [avatar, setAvatar] = useState(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);

  const mismatch = confirm.length > 0 && password !== confirm;

  // Free the object URL when the avatar changes / unmounts.
  useEffect(() => () => avatar && URL.revokeObjectURL(avatar), [avatar]);

  const handleAvatar = (e) => {
    const file = e.target.files?.[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mismatch) return;
    setLoading(true);
    // No backend yet — simulate a request.
    setTimeout(() => {
      setLoading(false);
      setToast("Demo mode: registration isn't connected to a backend yet.");
    }, 900);
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join the TSG Gym in under a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-500 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Avatar */}
        <div className="flex justify-center">
          <label className="group relative cursor-pointer" aria-label="Upload profile picture">
            <img
              src={avatar || profile}
              alt="Profile preview"
              className="h-20 w-20 rounded-full border-2 border-dashed border-brand-500/50 bg-muted object-cover transition-all duration-300 group-hover:border-brand-500"
            />
            <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white shadow-md transition-transform duration-300 group-hover:scale-110">
              <Camera className="h-4 w-4" />
            </span>
            <input type="file" name="avatar" accept="image/*" onChange={handleAvatar} className="sr-only" />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="fullName" className="form-label">Full name</label>
            <input id="fullName" name="fullName" type="text" autoComplete="name" required className="form-field" placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email" className="form-label">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required className="form-field" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="phone" className="form-label">Mobile</label>
            <input id="phone" name="phoneNumber" type="tel" pattern="[0-9]{10}" title="10-digit mobile number" autoComplete="tel" required className="form-field" placeholder="10-digit number" />
          </div>
          <div>
            <label htmlFor="category" className="form-label">Category</label>
            <select id="category" name="category" required defaultValue="" className="form-field">
              <option value="" disabled>Select category</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="gender" className="form-label">Gender</label>
            <select id="gender" name="gender" required defaultValue="" className="form-field">
              <option value="" disabled>Select gender</option>
              {genders.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="password" className="form-label">Password</label>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="new-password"
              minLength={8}
              required
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="form-label">Confirm password</label>
            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              autoComplete="new-password"
              required
              placeholder="Re-enter password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={mismatch}
              className={mismatch ? "border-destructive focus:border-destructive focus:ring-destructive/15" : undefined}
            />
          </div>
        </div>

        {mismatch && <p className="animate-fade-in text-sm font-medium text-destructive">Passwords don&apos;t match.</p>}

        <Button
          type="submit"
          size="lg"
          disabled={loading || mismatch}
          className="!mt-6 h-11 w-full rounded-lg text-base font-semibold shadow-lg shadow-brand-500/30 transition-all hover:-translate-y-0.5"
        >
          {loading ? <Loader2 className="animate-spin" /> : <UserPlus />}
          {loading ? "Creating account…" : "Sign up"}
        </Button>
      </form>
      <Toast message={toast} onClose={closeToast} />
    </AuthShell>
  );
};

export default Signup;
