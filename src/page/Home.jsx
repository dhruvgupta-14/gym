import Cards from "@/shared/Cards";
import Footer from "@/shared/Footer";
import Heropage from "@/shared/Heropage";
import Navbar from "@/shared/Navbar";
import Rules from "@/shared/Rules";
import React, { useRef } from "react";

const Home = () => {
  const scrollRefForSlots = useRef(null);
  const onScrollToSlots = () => {
    scrollRefForSlots.current.scrollIntoView({ behaviour: "smooth" });
  };

  return (
    <div className="overflow-x-hidden bg-[#eff5fb] text-[#081721] dark:bg-[#040a10] dark:text-[#deedf7]">
      <Navbar />
      <Heropage onScrollToSlots={onScrollToSlots} />
      <div ref={scrollRefForSlots}>
        <Cards />
      </div>
      <div id="rules">
        <Rules></Rules>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
