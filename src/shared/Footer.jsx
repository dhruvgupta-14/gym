import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import tsglogo from "@/assets/tsglogo-removebg-preview.png";
import { quickLinks, socialLinks } from "@/data/links";
import Reveal from "./Reveal";

const Footer = () => {
  return (
    <footer className="relative mt-auto overflow-hidden border-t bg-card">
      {/* soft brand glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="container relative grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1.5fr_1fr]">
        {/* Brand */}
        <Reveal className="flex flex-col items-center text-center md:items-start md:text-left">
          <img src={tsglogo} alt="TSG Logo" className="w-20 rounded-lg bg-white p-1.5 shadow-sm" />
          <h2 className="mt-4 text-lg font-semibold">Technology Students&apos; Gymkhana</h2>
          <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
            Indian Institute of Technology Kharagpur, West Bengal – 721302
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border bg-background text-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand-500 hover:bg-brand-500 hover:text-white hover:shadow-lg hover:shadow-brand-500/30"
              >
                <Icon />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Quick links */}
        <Reveal delay={100} className="hidden md:block">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.description}
                  className="group inline-flex items-center gap-1 text-sm transition-colors hover:text-brand-500"
                >
                  {link.title}
                  <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* CTA */}
        <Reveal
          delay={200}
          className="flex flex-col items-center text-center md:col-span-2 lg:col-span-1 lg:items-start lg:text-left"
        >
          <p className="font-display text-3xl font-bold">We&apos;re here.</p>
          <p className="font-display text-2xl font-semibold text-brand-500">Let&apos;s talk.</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Questions about slots, memberships or equipment? Drop us a message.
          </p>
          <Link
            to="/contact"
            className="group mt-5 inline-flex items-center gap-2 rounded-full border-2 border-brand-500 px-6 py-2.5 font-semibold transition-all duration-300 hover:bg-brand-500 hover:text-white hover:shadow-lg hover:shadow-brand-500/30"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <div className="border-t">
        <p className="container py-5 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Technology Students&apos; Gymkhana, IIT Kharagpur
        </p>
      </div>
    </footer>
  );
};

export default Footer;
