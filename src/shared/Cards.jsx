import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slots from "./Slots";
const Cards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState(null);

  const mockClasses = [
    { title: "6 AM Warriors: Rise, Sweat, Repeat!", time: "6:00 AM - 6:40 AM", seats: 10 },
    { title: "Power Hour: The 7 AM Spark!", time: "7:00 AM - 7:40 AM", seats: 5 },
    { title: "Afternoon Hustle: Beat the Midday Slump!", time: "3:40 PM - 4:20 PM", seats: 0 },
    { title: "Evening Flow: Unwind and Grind!", time: "4:20 PM - 9:40 PM", seats: 8 },
    { title: "Prime Time Pump: Own Your Evening!", time: "5:00 PM - 5:40 PM", seats: 3 },
    { title: "Sunset Shapers: End the Day with Strength!", time: "6:00 PM - 6:40 PM", seats: 15 },
  ];
  

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setSlideDirection(null);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  const navigate = (direction) => {
    if (isAnimating) return;

    setIsAnimating(true);
    setSlideDirection(direction);

    setTimeout(() => {
      if (direction === "left") {
        setCurrentIndex((prev) =>
          prev === 0 ? mockClasses.length - 1 : prev - 1
        );
      } else {
        setCurrentIndex((prev) =>
          prev === mockClasses.length - 1 ? 0 : prev + 1
        );
      }
    }, 250);
  };
  const getVisibleCards = () => {
    const cards = [];
    const prev = currentIndex === 0 ? mockClasses.length - 1 : currentIndex - 1;
    const next = currentIndex === mockClasses.length - 1 ? 0 : currentIndex + 1;

    cards.push(mockClasses[prev]);
    cards.push(mockClasses[currentIndex]);
    cards.push(mockClasses[next]);

    return cards;
  };
  return (
    <div>
      <div className="relative w-full max-w-[1200px] mx-auto px-16">
        {/* Navigation buttons */}
        <div className="absolute inset-y-0 left-0 flex items-center z-20">
          <button
            onClick={() => navigate("left")}
            disabled={isAnimating}
            className="flex items-center justify-center w-12 h-12 bg-white/80 rounded-full shadow-lg hover:bg-white transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Cards container */}
        <div className="overflow-hidden py-8">
          <div
            className={`flex justify-center items-center gap-4 ${
              slideDirection ? `carousel-slide-${slideDirection}` : ""
            }`}
          >
            {getVisibleCards().map((classInfo, idx) => (
              <div
                key={`${currentIndex}-${idx}`}
                className={`transition-all duration-500 ${
                  idx === 0
                    ? "card-prev"
                    : idx === 1
                    ? "card-current"
                    : "card-next"
                } ${
                  !slideDirection && idx === 1
                    ? "scale-110 -translate-y-6 z-10"
                    : !slideDirection
                    ? "scale-90 opacity-70"
                    : ""
                }`}
              >
                <Slots time={classInfo.time} seats={classInfo.seats} title={classInfo.title} />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-y-0 right-0 flex items-center z-20">
          <button
            onClick={() => navigate("right")}
            disabled={isAnimating}
            className="flex items-center justify-center w-12 h-12 bg-white/80 rounded-full shadow-lg hover:bg-white transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
      {/* Pagination dots */}
      <div className="w-full mt-[-20px]  flex flex-row items-center justify-center space-x-2 py-2">
        {mockClasses.map((_, index) => (
          <button
            key={index}
            disabled={isAnimating}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-orange-600 w-4" : "bg-gray-300"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Cards;
