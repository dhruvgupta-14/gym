import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, CalendarClock, Dumbbell, ScrollText, Users } from "lucide-react";
import image from "@/assets/Technology-Students-Gymkhana-in-IIT-Kharagpur-Campus-India.png";
import { Button } from "@/components/ui/button";
import { slots } from "@/data/slots";

const WORDS = ["KGPians!", "Warriors!", "Lifters!", "Champions!"];

/** Types, pauses, deletes and cycles through `words`. */
function useTypewriter(words, { typeSpeed = 110, deleteSpeed = 55, pause = 1600 } = {}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const stats = [
  { icon: CalendarClock, value: slots.length, label: "Daily slots" },
  { icon: Users, value: "40 min", label: "Per session" },
  { icon: Dumbbell, value: "100+", label: "Equipment" },
];

const Hero = ({ onScrollToSlots }) => {
  const typed = useTypewriter(WORDS);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden md:min-h-[calc(100svh-72px)]">
      {/* Background image with slow zoom */}
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full animate-zoom-out object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink-950/90 via-ink-950/70 to-brand-900/60" />

      {/* Floating blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-80 w-80 animate-blob rounded-full bg-brand-500/30 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-96 w-96 animate-blob rounded-full bg-amber-400/20 blur-3xl"
        style={{ animationDelay: "-7s" }}
      />

      <div className="container py-16 text-center text-white">
        <span className="inline-flex animate-fade-down items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-md sm:text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
          </span>
          TSG Gymnasium · IIT Kharagpur
        </span>

        <h1
          className="mx-auto mt-6 max-w-4xl animate-fade-up text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl"
          style={{ animationDelay: "150ms" }}
        >
          Welcome,{" "}
          <span className="text-gradient animate-gradient-x whitespace-nowrap">
            {typed}
            <span className="ml-0.5 inline-block w-[3px] animate-blink bg-brand-500 align-middle text-transparent">
              |
            </span>
          </span>
        </h1>

        <p
          className="mx-auto mt-5 max-w-2xl animate-fade-up text-base text-white/80 sm:text-lg"
          style={{ animationDelay: "300ms" }}
        >
          Reserve your workout slot in seconds, stay on top of gym notices and train
          with the community at the Technology Students&apos; Gymkhana.
        </p>

        <div
          className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "450ms" }}
        >
          <Button
            size="lg"
            onClick={onScrollToSlots}
            className="group h-12 rounded-full px-8 text-base font-semibold shadow-xl shadow-brand-500/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-brand-500/50"
          >
            View Available Slots
            <ArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-white/30 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-md hover:bg-white hover:text-ink-900"
          >
            <Link to="/rules">
              <ScrollText /> Gym Rules
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <dl
          className="mx-auto mt-14 grid max-w-3xl animate-fade-up grid-cols-3 gap-3 sm:gap-6"
          style={{ animationDelay: "600ms" }}
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/15 bg-white/5 px-2 py-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:bg-white/10 sm:p-5"
            >
              <Icon className="mx-auto h-5 w-5 text-brand-400 sm:h-6 sm:w-6" />
              <dd className="mt-2 font-display text-xl font-bold sm:text-3xl">{value}</dd>
              <dt className="text-[11px] uppercase tracking-wider text-white/70 sm:text-xs">{label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={onScrollToSlots}
        aria-label="Scroll to slots"
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border-2 border-white/40 pt-2 transition-colors hover:border-brand-400 md:flex"
      >
        <span className="h-2 w-1 animate-scroll-dot rounded-full bg-white" />
      </button>
    </section>
  );
};

export default Hero;
