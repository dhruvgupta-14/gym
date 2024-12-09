import React from "react";


const Slots = (props) => {
  // const props.seats = 0;
  return (
 
      <div className="w-[260px] p-4 sm:w-[400px] mx-auto my-8 dark:bg-[#040a10] border-2 border-gray-300 dark:border-gray-800 dark:shadow-gray-900 shadow-lg rounded-xl shadow-orange-200 sm:p-6 space-y-4 flex flex-col items-center text-center">
        <h1 className="text-base sm:text-xl font-bold text-orange-800 ">
          {props.title}
        </h1>
        <p className="dark:text-[#deedf7] text-[#081721]  text-[14px] sm:text-lg font-normal">
          Time: <span className="text-[12px] sm:text-base text-gray-700 dark:text-[#dddddd]">{props.time}</span>
        </p>

        {/* Seat Availability */}
        <div className="flex justify-center items-center space-x-2">
          <span className="dark:text-[#deedf7]  text-gray-900 font-thin text-[12px] sm:text-base ">
            Seats Available:
          </span>
          <span
            className={`text-[14px] sm:text-lg font-bold ${
              props.seats === 0 ? "text-red-400" : "text-orange-600"
            } dark:text-${props.seats === 0 ? "red-400" : "green-400"}`}
          >
            {props.seats}
          </span>
        </div>

        {/* Availability Alert */}
        <p
          className={`text-sm font-semibold ${
            props.seats === 0 ? "text-red-400" : "text-red-600"
          } dark:text-${props.seats === 0 ? "red-400" : "green-400"}`}
        >
          {props.seats === 0
            ? "Fully Booked! Check the Next Slot."
            : 
            "Hurry Up! Limited Slots Left!"
            }
        </p>

        {/* Book Now Button */}
        <button
          className={` font-medium py-2 px-4 rounded-lg border-2   ${
            props.seats === 0
              ? "cursor-not-allowed text-gray-600 border-gray-600 "
              : "bg-orange-600 hover:bg-orange-700 text-white"
          }`}
          disabled={props.seats === 0}
        >
          {props.seats === 0 ? "Not Available" : "Book Now"}
        </button>
      </div>  
   
  );
};

export default Slots;
