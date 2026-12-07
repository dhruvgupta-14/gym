import { gymRules } from "@/data/rules";
import Reveal from "./Reveal";

/** Grid of gym rules with staggered scroll-reveal. */
const RulesGrid = ({ limit }) => {
  const rules = limit ? gymRules.slice(0, limit) : gymRules;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {rules.map(({ icon: Icon, heading, content }, i) => (
        <Reveal key={heading} delay={(i % 3) * 100}>
          <article className="card-surface group relative h-full overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/10">
            {/* hover glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/0 blur-2xl transition-all duration-500 group-hover:bg-brand-500/20" />

            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 transition-all duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <span className="font-display text-3xl font-bold text-muted-foreground/20 transition-colors duration-500 group-hover:text-brand-500/30">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{content}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
};

export default RulesGrid;
