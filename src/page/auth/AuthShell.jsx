import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import image from "@/assets/loginImg.jpg";
import tsglogo from "@/assets/tsglogo.png";
import ThemeToggle from "@/shared/ThemeToggle";

/** Split-screen wrapper shared by the login and signup pages. */
const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-muted/40 p-4 sm:p-6">
    {/* background blobs */}
    <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 animate-blob rounded-full bg-brand-500/20 blur-3xl" />
    <div
      className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 animate-blob rounded-full bg-amber-400/20 blur-3xl"
      style={{ animationDelay: "-7s" }}
    />

    <div className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-6 sm:right-6 sm:top-6">
      <Link
        to="/"
        className="group flex items-center gap-1.5 rounded-full border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-brand-500 hover:text-brand-500"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Home
      </Link>
      <ThemeToggle />
    </div>

    <div className="relative mt-16 grid w-full max-w-5xl animate-scale-in overflow-hidden rounded-3xl border bg-card shadow-2xl shadow-black/10 lg:mt-0 lg:grid-cols-2">
      {/* Image panel */}
      <div className="relative hidden lg:block">
        <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full animate-zoom-out object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-brand-700/20" />
        <div className="absolute inset-x-0 bottom-0 p-10 text-white">
          <p className="animate-fade-up font-display text-3xl font-bold leading-snug" style={{ animationDelay: "300ms" }}>
            Stronger every day,
            <br />
            <span className="text-brand-400">together.</span>
          </p>
          <p className="mt-3 max-w-sm animate-fade-up text-sm text-white/75" style={{ animationDelay: "450ms" }}>
            Book slots, manage your membership and stay updated with the TSG Gym — all in one place.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
        <div className="mb-8 flex flex-col items-center text-center">
          <img src={tsglogo} alt="TSG" className="h-16 w-16 animate-fade-down rounded-xl bg-white p-1.5 shadow-sm" />
          <h1 className="mt-4 animate-fade-up text-2xl font-bold sm:text-3xl" style={{ animationDelay: "100ms" }}>
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 animate-fade-up text-sm text-muted-foreground" style={{ animationDelay: "160ms" }}>
              {subtitle}
            </p>
          )}
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "220ms" }}>
          {children}
        </div>

        {footer && <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>}
      </div>
    </div>
  </div>
);

export default AuthShell;
