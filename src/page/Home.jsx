import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/shared/Navbar";
import Footer from "@/shared/Footer";
import Hero from "@/shared/Hero";
import SlotCarousel from "@/shared/SlotCarousel";
import RulesGrid from "@/shared/RulesGrid";
import Reveal from "@/shared/Reveal";

const Home = () => {
  const slotsRef = useRef(null);
  const scrollToSlots = () => slotsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Hero onScrollToSlots={scrollToSlots} />

        <div id="slots" ref={slotsRef} className="scroll-mt-16">
          <SlotCarousel />
        </div>

        <section id="rules" className="scroll-mt-16 bg-muted/40 py-20 md:py-28">
          <div className="container">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Gym etiquette</span>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Rules &amp; Regulations</h2>
              <p className="mt-4 text-muted-foreground">
                Please follow these guidelines to ensure a safe and enjoyable experience for all members.
              </p>
            </Reveal>

            <RulesGrid limit={6} />

            <Reveal className="mt-12 text-center">
              <Link
                to="/rules"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-brand-500 px-7 py-3 font-semibold transition-all duration-300 hover:bg-brand-500 hover:text-white hover:shadow-lg hover:shadow-brand-500/30"
              >
                View all rules
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
