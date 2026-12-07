import { Link } from "react-router-dom";
import { Clock, Users } from "lucide-react";
import { SLOT_CAPACITY } from "@/data/slots";
import { cn } from "@/lib/utils";

const getStatus = (seats) => {
  if (seats === 0) return { label: "Fully booked", tone: "bg-red-500/10 text-red-600 dark:text-red-400", bar: "bg-red-500" };
  if (seats <= 5) return { label: "Filling fast", tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400", bar: "bg-amber-500" };
  return { label: "Available", tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" };
};

const SlotCard = ({ title, tagline, time, seats, active = false, focusable = active }) => {
  const status = getStatus(seats);
  const isFull = seats === 0;
  const filled = Math.round(((SLOT_CAPACITY - seats) / SLOT_CAPACITY) * 100);

  return (
    <article
      className={cn(
        "card-surface relative flex h-full flex-col overflow-hidden p-6 transition-shadow duration-500 sm:p-7",
        active && "shadow-2xl shadow-brand-500/20 ring-1 ring-brand-500/40"
      )}
    >
      {/* accent bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-amber-400" />

      <div className="flex items-start justify-between gap-3">
        <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", status.tone)}>{status.label}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5" /> {SLOT_CAPACITY} max
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold sm:text-2xl">{title}</h3>
      <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400">{tagline}</p>

      <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-4 w-4 text-brand-500" />
        <span className="font-medium text-foreground">{time}</span>
      </p>

      {/* seat meter */}
      <div className="mt-5">
        <div className="mb-1.5 flex justify-between text-sm">
          <span className="text-muted-foreground">Seats left</span>
          <span className={cn("font-bold", isFull ? "text-red-500" : "text-foreground")}>
            {seats} / {SLOT_CAPACITY}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className={cn("h-full rounded-full transition-[width] duration-1000 ease-out", status.bar)}
            style={{ width: active ? `${filled}%` : "0%" }}
          />
        </div>
      </div>

      <div className="mt-auto pt-6">
        {isFull ? (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-xl border-2 border-dashed py-2.5 text-sm font-semibold text-muted-foreground"
          >
            Not available — try the next slot
          </button>
        ) : (
          <Link
            to="/login"
            tabIndex={focusable ? 0 : -1}
            className="block w-full rounded-xl bg-brand-500 py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/40"
          >
            Book Now
          </Link>
        )}
      </div>
    </article>
  );
};

export default SlotCard;
