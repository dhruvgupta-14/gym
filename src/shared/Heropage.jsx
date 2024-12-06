import React, { useState, useEffect } from "react";
import image from "@/assets/Technology-Students-Gymkhana-in-IIT-Kharagpur-Campus-India.png";
import { Button } from "@/components/ui/button";
import { MoveDown } from "lucide-react";

const Heropage = (props) => {
  const fullText = "Welcome KGPIANS"; // Full text
  const orangeTextStart = 8; // Index where "KGPIANS" starts
  const [displayedText, setDisplayedText] = useState(""); // Current text being displayed
  const [index, setIndex] = useState(0); // Current character index
  const [isTypingFinished, setIsTypingFinished] = useState(false); // Flag to check if typing is finished
  const typingSpeed = 200; // Speed of typing effect in milliseconds

  useEffect(() => {
    // Check if typing is finished
    if (index < fullText.length && !isTypingFinished) {
      const typingInterval = setInterval(() => {
        setDisplayedText((prev) => prev + fullText[index]); // Add next character
        setIndex((prev) => prev + 1); // Increment index
      }, typingSpeed);

      return () => clearInterval(typingInterval); // Cleanup interval on unmount
    } else if (index >= fullText.length && !isTypingFinished) {
      // Once typing is finished, set isTypingFinished to true after 1 second
      const timeout = setTimeout(() => {
        setIsTypingFinished(true);
      }, 1000); // 1-second pause before resetting

      return () => clearTimeout(timeout); // Cleanup timeout
    }
  }, [index, isTypingFinished]);

  useEffect(() => {
    // Reset text and index when typing is finished
    if (isTypingFinished) {
      setTimeout(() => {
        setDisplayedText(""); // Clear text
        setIndex(0); // Reset index
        setIsTypingFinished(false); // Set typing back to false to start typing again
      }, 1000); // 1-second delay before starting again
    }
  }, [isTypingFinished]);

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
        {/* Dynamic Typing Effect for Title */}
        <h1 className=" text-3xl md:text-4xl lg:text-5xl font-bold">
          {displayedText.slice(0, orangeTextStart)}
          <span className="text-[#ff7300]">
            {displayedText.slice(orangeTextStart)}
          </span>
          <span className=" text-[#ff7300] animate-blink">|</span> {/* Blinking cursor */}
        </h1>

        {/* Button */}
        <Button
          className="bg-[#ff7300] hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500 flex items-center space-x-2  text-[#081721]  dark:text-[#deedf7] md:text-[1.5rem] md:py-8 md:px-6"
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
