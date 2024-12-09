import React, { useState, useEffect } from "react";
import image from "@/assets/Technology-Students-Gymkhana-in-IIT-Kharagpur-Campus-India.png";
import { Button } from "@/components/ui/button";
import { MoveDown } from "lucide-react";
import TypingText from "./TypingText";

const Heropage = (props) => {
  const [typingStart, setTypingStart] = useState(false);
  const [typeKGPIANS, setTypeKGPIANS] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      setTypingStart(true);
    }, 2100);
  }, []);
  useEffect(() => {
    setTimeout(() => {
      setTypeKGPIANS(true);
    }, 4300);
  }, [typeKGPIANS]);
  return (
    <div className="w-[100vw] flex flex-col items-center justify-center relative bg-[#eff5fb] text-[#081721] dark:bg-[#040a10] dark:text-[#deedf7]">
      {/* Background Image */}
      <img
        src={image}
        alt="IIT Kharagpur"
        className="w-[96vw] border rounded-lg min-h-[60vh] max-h-[85vh] "
      />
      <div className="absolute top-0 bottom-0 w-[96vw] max-h-[85vh] rounded-lg bg-[#f5b682] opacity-50"></div>
      {/* Content Overlay */}
      <div className="absolute flex flex-col justify-center items-center space-y-8 rounded-lg p-4 text-center">
        <h1 className=" text-3xl md:text-4xl lg:text-5xl font-bold animate-upward flex">
          {typingStart ?(
            <div className="flex gap-[4px]">
              <TypingText text="Welcome"></TypingText>
              {typeKGPIANS && (
                <span className="text-[#ff7300]">
                  <TypingText text="KGPIANS!"></TypingText>
                </span>
              )}
            </div>
          ):<span className=" text-[#ff7300] animate-blink">|</span>}
          
        </h1>

        <Button
          className="bg-[#ff7300] hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500 flex items-center space-x-2  text-[#081721]  dark:text-[#deedf7] md:text-[1.5rem] md:py-8 md:px-6 animate-slide"
          onClick={props.onScrollToSlots}
        >
          <span>Available Slots</span>
          <MoveDown />
        </Button>
      </div>
    </div>
  );
};

export default Heropage;
