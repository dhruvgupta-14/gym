import Layout from '@/shared/Layout'
import React from 'react'

const Rule = () => {
  const gymRules = [
    {
      heading: "Respect Others",
      content:
        "Be considerate of fellow gym-goers by sharing equipment, keeping noise levels low, and maintaining a positive attitude.",
    },
    {
      heading: "Clean Equipment After Use",
      content:
        "Always wipe down machines, benches, and mats after use to maintain hygiene for everyone.",
    },
    {
      heading: "Proper Attire Required",
      content:
        "Wear appropriate workout clothing and footwear to ensure safety and comfort.",
    },
    {
      heading: "No Food in Workout Areas",
      content:
        "To maintain cleanliness, avoid bringing food into workout zones. Water bottles are allowed.",
    },
    {
      heading: "Return Equipment After Use",
      content:
        "Re-rack weights and return equipment to its designated area to keep the gym organized for others.",
    },
    {
      heading: "Time Limits on Machines",
      content:
        "Limit your use of cardio machines to 30 minutes during peak hours to allow others a turn.",
    },
    {
      heading: "Use Lockers for Belongings",
      content:
        "Store personal items in lockers to keep workout areas clutter-free and safe.",
    },
    {
      heading: "No Outside Trainers",
      content:
        "Only certified gym staff are permitted to offer training or coaching services within the facility.",
    },
    {
      heading: "Report Damaged Equipment",
      content:
        "Inform staff immediately about any damaged or malfunctioning equipment to ensure safety.",
    },
    {
      heading: "Keep Phones on Silent",
      content:
        "Minimize distractions by keeping your phone on silent mode while in the gym.",
    },
    {
      heading: "Warm-Up and Cool Down",
      content:
        "Engage in proper warm-up and cool-down exercises to prevent injuries and enhance recovery.",
    },
    {
      heading: "Respect Personal Space",
      content:
        "Maintain a respectful distance from others during workouts to avoid disruption.",
    },
  ];
  return (
    <Layout navOpt="Home" navOpt2="Rules & Regulations">
       <div className="mx-auto my-10 py-6 px-6 rounded-lg  dark:border-gray-800 border-2 border-gray-300  max-w-[1200px]">
      <h1 className="text-center font-bold text-3xl text-orange-700">
        Rules and Regulation
      </h1>
      <p className="text-center mt-2 text-gray-900 text-lg dark:text-gray-300">
        Please follow these guidelines to ensure a safe and enjoyable experience
        for all members
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 px-3">
        {gymRules.map((rule, index) => (
          <div
            className="group bg-[#ffc8b6]  rounded-xl p-6  duration-300 hover:scale-105 hover:bg-[#ffc79a] "
            key={index}
          >
            <div className="flex items-start gap-4">
              {/* <div className="p-3 rounded-lg bg-pink-500/10 text-pink-400 group-hover:bg-pink-500/20 transition-colors">
                  
                </div> */}
              <div>
                <h3 className="text-lg font-semibold text-orange-600 mb-2">
                  {rule.heading}
                </h3>
                <p className="text-gray-700 leading-relaxed">{rule.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </Layout>
  )
}

export default Rule