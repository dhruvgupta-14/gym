import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slots } from "@/data/slots";
import useInView from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import SlotCard from "./SlotCard";
import Reveal from "./Reveal";

const GAP = 24;
const MAX_CARD = 360;
const AUTOPLAY_MS = 5000;

const SlotCarousel = () => {
  const count = slots.length;
  // Slides are rendered three times; `pos` points into the middle copy so there
  // are always neighbours on both sides. After a transition that lands outside
  // the middle copy we silently jump back to the equivalent middle position.
  const [pos, setPos] = useState(count);
  const [animate, setAnimate] = useState(true);
  const index = ((pos % count) + count) % count;
  const [width, setWidth] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewportRef = useRef(null);
  const touchStartX = useRef(null);
  const [sectionRef, inView] = useInView({ once: false, threshold: 0.3 });

  const cardWidth = Math.min(MAX_CARD, Math.max(width - 64, 240));
  const offset = width / 2 - (pos * (cardWidth + GAP) + cardWidth / 2);

  // Track viewport width so the active card always sits centred.
  useLayoutEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const update = () => setWidth(node.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const goTo = useCallback((i) => setPos(count + i), [count]);
  // Clamp so rapid clicks can't run past the rendered copies.
  const next = useCallback(() => setPos((p) => Math.min(p + 1, count * 3 - 1)), [count]);
  const prev = useCallback(() => setPos((p) => Math.max(p - 1, 0)), []);

  // Once the slide animation has finished, jump back into the middle copy.
  // (A timer is used instead of `transitionend`, which doesn't fire in background tabs.)
  useEffect(() => {
    if (pos >= count && pos < count * 2) return;
    const id = setTimeout(() => {
      setAnimate(false);
      setPos(count + index);
    }, 720);
    return () => clearTimeout(id);
  }, [pos, count, index]);

  // Re-enable transitions on the frame after an instant re-centre.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  // Autoplay — only while visible and not hovered / focused.
  useEffect(() => {
    if (paused || !inView) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, inView, next, pos]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Book your session</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Today&apos;s Available Slots</h2>
          <p className="mt-4 text-muted-foreground">
            Each session runs for 40 minutes. Pick the one that fits your day and lock in your spot before it fills up.
          </p>
        </Reveal>
      </div>

      <Reveal delay={150} className="relative mx-auto mt-12 max-w-6xl px-2 sm:px-6">
        <div
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Available gym slots"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="overflow-hidden py-8 outline-none [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <div
            className={cn("flex", animate && "transition-transform duration-700 ease-out-expo")}
            style={{ gap: GAP, transform: `translate3d(${offset}px,0,0)` }}
          >
            {[...slots, ...slots, ...slots].map((slot, i) => {
              // Visual state follows the logical slot so the silent re-centre is seamless.
              const active = i % count === index;
              const current = i === pos;
              return (
                <div
                  key={`${slot.id}-${i}`}
                  aria-hidden={!current}
                  onClick={() => !current && setPos(i)}
                  className={cn(
                    "shrink-0",
                    animate && "transition-all duration-700 ease-out-expo",
                    active ? "scale-100 opacity-100" : "scale-[0.88] cursor-pointer opacity-40 hover:opacity-70"
                  )}
                  style={{ width: cardWidth }}
                >
                  <SlotCard {...slot} active={active} focusable={current} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Arrows */}
        {[
          { onClick: prev, label: "Previous slot", Icon: ChevronLeft, side: "left-2 sm:left-4" },
          { onClick: next, label: "Next slot", Icon: ChevronRight, side: "right-2 sm:right-4" },
        ].map(({ onClick, label, Icon, side }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            aria-label={label}
            className={cn(
              "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-card/90 shadow-lg backdrop-blur transition-all duration-300 hover:scale-110 hover:border-brand-500 hover:bg-brand-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:h-12 sm:w-12",
              side
            )}
          >
            <Icon className="h-5 w-5" />
          </button>
        ))}
      </Reveal>

      {/* Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {slots.map((slot, i) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to ${slot.title}`}
            aria-current={i === index}
            className={cn(
              "h-2.5 rounded-full transition-all duration-500",
              i === index ? "w-8 bg-brand-500" : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
            )}
          />
        ))}
      </div>
    </section>
  );
};

export default SlotCarousel;
