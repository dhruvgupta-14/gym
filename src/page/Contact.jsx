import { Button } from "@/components/ui/button";
import Layout from "@/shared/Layout";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import React from "react";

const Contact = () => {
  const userDetail = [
    { type: "email", name: "email", title: "Email" },
    { type: "text", name: "name", title: "Name" },
    {
      type: "tel",
      name: "phoneNumber",
      title: "Mobile (123-456-7890)",
      pattern: "d{10}",
    },
    { type: "text", name: "message", title: "Your Message" },
  ];
  return (
    <Layout navOpt="Home" navOpt2="Contact">
      <div className="flex justify-between items-center px-8 py-8 border-[3px] rounded-xl border-black">
        <div className="flex flex-col gap-7">
          <a
            href="mailto:dhruvpahariya692@gmail.com"
            className="flex items-start space-x-2 font-bold"
          >
            <MessageCircle></MessageCircle>
            <div className="flex flex-col">
              <div>
                <h1 className="font-bold text-lg">Chat to us</h1>
                <p className="text-gray-500 font-extralight text-sm">
                  Our Friendly Team is here to help
                </p>
              </div>
              <p className="font-semibold text-gray-800">
                dhruvpahariya692@gmail.com
              </p>
            </div>
          </a>
          <a
            href="https://www.google.com/maps?q=1600+Amphitheatre+Parkway,+Mountain+View,+CA"
            className="flex items-start space-x-2 font-bold"
          >
            <MapPin></MapPin>
            <div className="flex flex-col">
              <div>
                <h1 className="font-bold text-lg">Visit us</h1>
                <p className="text-gray-500 font-extralight text-sm">
                  Come say hello at our office
                </p>
              </div>
              <p className="font-semibold text-gray-800">
                Technology Student's Gymkhana
              </p>
            </div>
          </a>
          <a
            href="tel:+1234567890"
            className="flex items-start space-x-2 font-bold"
          >
            <Phone></Phone>
            <div className="flex flex-col">
              <div>
                <h1 className="font-bold text-lg">Call us</h1>
                <p className="text-gray-500 font-extralight text-sm">
                  5pm-12pm
                </p>
              </div>
              <p className="font-semibold text-gray-800">1234567890</p>
            </div>
          </a>
        </div>
        <div className="flex flex-col gap-4 py-4 px-6 rounded-lg bg-[#ffc8b6]">
          <h1 className="font-bold text-3xl">Mail us</h1>
          <p className="text-lg font-thin">Tell us more about yourself and what you're got in mind</p>
          <div className="flex flex-col items-center gap-5">
            {userDetail.map((user, index) => (
              <div className="w-full  relative  group text-black" key={index}>
                <input
                  type={user.type}
                  name={user.name}
                  pattern={user.pattern || ""}
                  className="block py-2.5 px-0 w-full text-sm  bg-transparent  border-b-2 border-gray-900 dark:border-gray-50 dark:focus:border-orange-600 focus:outline-none  focus:border-orange-600 peer"
                  placeholder=""
                  required
                />
                <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  {user.title}
                </label>
              </div>
            ))}
          </div>
          <Button>Submit</Button>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
