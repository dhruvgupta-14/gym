import { NavLink } from "react-router-dom";
import { accountNav } from "@/data/account";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }) =>
  cn(
    "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
    isActive
      ? "bg-brand-500 text-white shadow-md shadow-brand-500/30"
      : "text-muted-foreground hover:bg-accent hover:text-brand-600 dark:hover:text-brand-400"
  );

/** Account navigation: vertical sidebar on desktop, scrollable tabs on mobile. */
const Sidebar = () => {
  let lastGroup;

  return (
    <>
      {/* Mobile tabs */}
      <nav aria-label="Account" className="-mx-4 overflow-x-auto px-4 pb-1 md:hidden">
        <ul className="flex w-max gap-2">
          {accountNav.map(({ icon: Icon, title, to }) => (
            <li key={to}>
              <NavLink to={to} className={(s) => cn(linkClass(s), "whitespace-nowrap border", !s.isActive && "bg-card")}>
                <Icon className="h-4 w-4" /> {title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop sidebar */}
      <aside className="card-surface sticky top-24 hidden h-fit w-64 shrink-0 animate-fade-up p-3 md:block">
        <nav aria-label="Account">
          <ul className="flex flex-col gap-1">
            {accountNav.map(({ icon: Icon, title, to, group }) => {
              const showGroup = group && group !== lastGroup;
              lastGroup = group;
              return (
                <li key={to}>
                  {showGroup && (
                    <p className="mb-1 mt-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
                      {group}
                    </p>
                  )}
                  <NavLink to={to} className={linkClass}>
                    <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    {title}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
