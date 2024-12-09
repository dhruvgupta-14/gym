import React, { useEffect, useState } from "react";

const TypingText = (props) => {
  const text = props.text;
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [isTypingFinished, setIsTypingFinished] = useState(false);
  const typingSpeed = 250;
  useEffect(() => {
    if (index < text.length && !isTypingFinished) {
      const typingInterval = setInterval(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, typingSpeed);
      return () => clearInterval(typingInterval);
    } else if (index >= text.length && !isTypingFinished) {
      const timeout = setTimeout(() => {
        setIsTypingFinished(true);
      }, 1200);
      return () => clearTimeout(timeout);
    }
  }, [index, isTypingFinished]);
  return <span>{displayedText}</span>;
};

export default TypingText;
