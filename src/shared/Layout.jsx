import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = (props) => {
  return (
    <div className="overflow-x-hidden text-[#081721] dark:bg-[#040a10] dark:text-[#deedf7] min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Header Section */}
      <div className="bg-[#ff7300] w-full h-[100px] md:h-[120px] flex flex-col px-6 md:px-16 py-4 relative">
        <h1 className="text-white text-2xl md:text-3xl font-semibold">
          {props.navOpt2}
        </h1>
        <div className="text-white text-sm md:text-base font-medium flex space-x-2 mt-2 md:mt-0">
          <span className="text-gray-900">{props.navOpt}</span>
          <span className="text-white">|</span>
          <span className="text-white hover:text-gray-300 cursor-pointer">
            {props.navOpt2}
          </span>
        </div>
      </div>

      
      <main className="flex-grow px-4 sm:px-4 md:px-8 py-4 md:py-6 w-full">
        {props.children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};


export default Layout;
