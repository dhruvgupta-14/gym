import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Navbar from "./Navbar";
import Footer from "./Footer";

/**
 * Page shell: navbar, optional title banner with breadcrumb, content, footer.
 *
 * @param title       Banner heading (omit to hide the banner).
 * @param subtitle    Optional line under the heading.
 * @param breadcrumb  Array of { label, to? } — the last item is the current page.
 */
const Layout = ({ title, subtitle, breadcrumb = [], className, children }) => {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      {title && (
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 via-brand-500 to-amber-500 text-white">
          {/* decorative shapes */}
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 animate-blob rounded-full bg-white/10 blur-2xl" />
          <div
            className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 animate-blob rounded-full bg-amber-300/20 blur-2xl"
            style={{ animationDelay: "-6s" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] [background-size:22px_22px]" />

          <div className="container relative py-10 md:py-14">
            {breadcrumb.length > 0 && (
              <nav aria-label="Breadcrumb" className="animate-fade-down">
                <ol className="flex flex-wrap items-center gap-1 text-sm font-medium text-white/80">
                  {breadcrumb.map((crumb, i) => (
                    <li key={crumb.label} className="flex items-center gap-1">
                      {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
                      {crumb.to ? (
                        <Link to={crumb.to} className="transition-colors hover:text-white">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-white">{crumb.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <h1
              className="mt-2 animate-fade-up text-3xl font-bold md:text-4xl"
              style={{ animationDelay: "80ms" }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                className="mt-2 max-w-2xl animate-fade-up text-white/85 md:text-lg"
                style={{ animationDelay: "160ms" }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </section>
      )}

      <main className={cn("flex-1 animate-fade-in", className)}>{children}</main>

      <Footer />
    </div>
  );
};

export default Layout;
