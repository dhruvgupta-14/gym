import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { KeyRound, LogOut, Menu, UserRoundPen, X } from "lucide-react";
import tsglogo from "@/assets/tsglogo-removebg-preview.png";
import IIT_Kharagpur_Logo from "@/assets/IIT_Kharagpur_Logo.svg";
import profile from "@/assets/profile-icon-design-free-vector-removebg-preview.png";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { navItems } from "@/data/links";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

const isActive = (item, pathname) =>
  item.match ? pathname.startsWith(item.match) : pathname === item.path;

const Navbar = () => {
  // Authentication is not wired up yet — flip this to preview the signed-in UI.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer whenever the route changes.
  useEffect(() => setIsOpen(false), [pathname]);

  // Lock body scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "glass border-x-0 border-t-0 shadow-lg shadow-black/5"
            : "border-b border-transparent bg-background"
        )}
      >
        <nav className="container flex h-16 items-center justify-between gap-4 md:h-[72px]">
          {/* Logos */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.iitkgp.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IIT Kharagpur website"
              className="shrink-0 rounded-md bg-white p-1 shadow-sm transition-transform duration-300 hover:scale-105"
            >
              <img src={IIT_Kharagpur_Logo} alt="IIT Kharagpur" className="h-8 w-auto" />
            </a>
            <Link to="/" className="group flex items-center gap-2.5">
              <img
                src={tsglogo}
                alt="TSG"
                className="h-10 w-auto rounded-md bg-white p-1 shadow-sm transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105"
              />
              <span className="font-display text-xl font-semibold leading-none">
                TSG <span className="text-brand-500">Gym</span>
              </span>
            </Link>
          </div>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={cn(
                    "link-underline py-1 text-sm font-semibold uppercase tracking-wide transition-colors hover:text-brand-500",
                    isActive(item, pathname) && "text-brand-500 after:scale-x-100"
                  )}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            {!isLoggedIn ? (
              <div className="hidden items-center gap-2 lg:flex">
                <Button asChild variant="ghost" className="font-semibold">
                  <Link to="/login">Login</Link>
                </Button>
                <Button
                  asChild
                  className="font-semibold shadow-md shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/40"
                >
                  <Link to="/signup">Register</Link>
                </Button>
              </div>
            ) : (
              <Popover>
                <PopoverTrigger
                  aria-label="Account menu"
                  className="rounded-full ring-2 ring-transparent transition hover:ring-brand-500"
                >
                  <Avatar>
                    <AvatarImage src={profile} alt="Profile" />
                  </Avatar>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-52 p-1.5">
                  <AccountMenuLink to="/user/editProfile" icon={UserRoundPen}>
                    My Profile
                  </AccountMenuLink>
                  <AccountMenuLink to="/user/changePassword" icon={KeyRound}>
                    Change Password
                  </AccountMenuLink>
                  <button
                    type="button"
                    onClick={() => setIsLoggedIn(false)}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </PopoverContent>
              </Popover>
            )}

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-card transition-colors hover:border-brand-500 hover:text-brand-500 lg:hidden"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer (outside <header> so backdrop-filter doesn't trap position:fixed) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 animate-fade-in bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <aside className="absolute inset-y-0 right-0 flex w-[82%] max-w-xs animate-slide-in-right flex-col border-l bg-background p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-display text-lg font-semibold">Menu</span>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-brand-500 hover:text-brand-500"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <li
                  key={item.path}
                  className="animate-fade-up"
                  style={{ animationDelay: `${80 + i * 60}ms` }}
                >
                  <NavLink
                    to={item.path}
                    className={cn(
                      "flex items-center rounded-lg px-3 py-3 font-semibold transition-colors hover:bg-accent hover:text-brand-500",
                      isActive(item, pathname) && "bg-accent text-brand-500"
                    )}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            {!isLoggedIn && (
              <div
                className="mt-auto grid animate-fade-up grid-cols-2 gap-3"
                style={{ animationDelay: "400ms" }}
              >
                <Button asChild variant="outline">
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link to="/signup">Register</Link>
                </Button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
};

const AccountMenuLink = ({ to, icon: Icon, children }) => (
  <Link
    to={to}
    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-brand-500"
  >
    <Icon className="h-4 w-4" /> {children}
  </Link>
);

export default Navbar;
