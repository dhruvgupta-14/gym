import { BellOff, CalendarDays } from "lucide-react";
import Layout from "@/shared/Layout";
import Reveal from "@/shared/Reveal";
import { notices } from "@/data/notices";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const Notice = () => {
  return (
    <Layout
      title="Notices"
      subtitle="Announcements, schedule changes and maintenance updates from the gym."
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Notices" }]}
    >
      <div className="container max-w-4xl py-14 md:py-20">
        {notices.length > 0 ? (
          <>
            <Reveal className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-semibold sm:text-2xl">Latest Notices</h2>
              <span className="rounded-full bg-brand-500/10 px-3 py-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
                {notices.length} new
              </span>
            </Reveal>

            {/* timeline */}
            <ol className="relative space-y-6 border-l-2 border-dashed border-brand-500/30 pl-6 sm:pl-8">
              {notices.map(({ id, icon: Icon, tag, heading, details, date }, i) => (
                <Reveal as="li" key={id} direction="right" delay={i * 120} className="relative">
                  <span className="absolute -left-[37px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-4 border-background bg-brand-500 sm:-left-[45px]">
                    {i === 0 && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />}
                  </span>

                  <article className="card-surface group flex flex-col gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/10 sm:flex-row sm:items-start sm:p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                          {tag}
                        </span>
                        <time dateTime={date} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5" /> {formatDate(date)}
                        </time>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold">{heading}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{details}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
          </>
        ) : (
          <Reveal direction="zoom" className="card-surface flex flex-col items-center justify-center gap-4 py-20 text-center">
            <span className="flex h-16 w-16 animate-float items-center justify-center rounded-full bg-muted text-muted-foreground">
              <BellOff className="h-8 w-8" />
            </span>
            <p className="text-xl font-medium">There are currently no notices</p>
            <p className="text-sm text-muted-foreground">Check back later for updates.</p>
          </Reveal>
        )}
      </div>
    </Layout>
  );
};

export default Notice;
