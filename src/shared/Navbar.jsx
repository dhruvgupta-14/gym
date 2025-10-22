import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import tsglogo from "@/assets/tsglogo-removebg-preview.png";
import IIT_Kharagpur_Logo from "@/assets/IIT_Kharagpur_Logo.svg";
import profile from "@/assets/profile-icon-design-free-vector-removebg-preview.png";
import { LogOut, Menu, Settings, UserRoundPen, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import DarkModeToggle from "./DarkModeToggle";

const Navbar = () => {
  const [user, setUser] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const menuItems = [
    { name: "RULES & REGULATIONS", path: "/#rules" },
    { name: "NOTICES", path: "/notice" },
    { name: "CONTACT", path: "/contact" },
    { name: "MY ACCOUNT", path: "/user/editProfile" },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={`flex py-3 md:px-8 px-5 w-full justify-between items-center  border-b mb-2 bg-[#eff5fb] text-[#081721] dark:bg-[#040a10] dark:text-[#deedf7]`}
    >
      <div className="flex items-center gap-8">
        {/* Logo Section */}
        <div className="flex items-center space-x-4  ">
          <Link to="https://www.iitkgp.ac.in/" target="_blank">
            <img
              src={IIT_Kharagpur_Logo}
              alt="IIT Kharagpur Logo"
              className="h-9 w-auto  dark:bg-gray-50 rounded p-1 dark:h-10 "
            />
          </Link>
          <Link
            to="/"
            className="flex gap-3 items-center hover:text-orange-600"
          >
            <img
              src={tsglogo}
              alt="TSG Logo"
              className="h-10 w-auto dark:bg-gray-50 rounded p-1 "
            />
            <div className="text-[24px] flex items-center h-full  font-thin">
              <span>TSG</span>
            </div>
          </Link>
        </div>

        <ul className="hidden lg:flex  items-center justify-center xl:space-x-4 space-x-4 lg:text-sm">
          {menuItems.map((item, index) => {
            if (index === 3) {
              return (
                <Link key={index} to={item.path}>
                  <li
                    className={`${
                      location.pathname.startsWith("/user")
                        ? "text-[#ff7300]"
                        : ""
                    } font-semibold cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#ff7300] transition-all`}
                  >
                    {item.name}
                  </li>
                </Link>
              );
            } else {
              return (
                <Link key={index} to={item.path}>
                  <li
                    className={`${
                      location.pathname === item.path ? "text-[#ff7300]" : ""
                    } font-semibold cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#ff7300] transition-all`}
                  >
                    {item.name}
                  </li>
                </Link>
              );
            }
          })}
        </ul>
      </div>

      {/* Login/Register or Logout Button */}
      <div className="flex items-center space-x-2  ">
        {/* <DarkModeToggle></DarkModeToggle> */}
        {!user ? (
          <div className="hidden lg:flex space-x-4">
            <Link to="/login">
              <Button className="bg-[#040a10] text-[#deedf7] dark:bg-[#deedf7] dark:text-[#081721] text-sm lg:text-base ">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-[#ff7300] hover:bg-orange-600 text-sm lg:text-base  ">
                Register
              </Button>
            </Link>
          </div>
        ) : (
          <Popover className="mx-10">
            <PopoverTrigger>
              <Avatar>
                <AvatarImage src={profile} />
              </Avatar>
            </PopoverTrigger>
            <PopoverContent className="bg-[#deedf7] flex flex-col w-[200px] p-0">
              <Link to="/user/editProfile">
                <Button className="bg-white text-black hover:text-orange-600 hover:bg-white border-b-2 border-b-gray-300 w-full rounded-none">
                  <UserRoundPen></UserRoundPen>My Profile
                </Button>
              </Link>
              <Link>
                <Button className="bg-white text-black hover:text-orange-600 hover:bg-white border-b-2 border-b-gray-300 w-full rounded-none ">
                  <Settings></Settings>Change Password
                </Button>
              </Link>
              <Button
                className="bg-white text-black hover:text-orange-600 hover:bg-white border-b-2 border-b-gray-300 w-full rounded-none"
                onClick={() => setUser(false)}
              >
                <LogOut></LogOut>Logout
              </Button>
            </PopoverContent>
          </Popover>
        )}
        <button
          className="lg:hidden h-8 w-8 flex items-center justify-center"
          onClick={toggleMenu}
        >
          <Menu className="h-full w-full" />
        </button>
      </div>

      {/* Mobile Menu - shown only when isOpen is true */}
      {isOpen && (
        <div
          className="lg:hidden fixed top-0 right-0 z-[100]
         bg-gray-50 dark:bg-[#040a10]  p-6 flex flex-col bottom-0 border-2 border-gray-100 shadow-xl gap-2 shadow-blue-300 dark:shadow-orange-400 dark:border-gray-500 rounded-r-md"
        >
          <button
            className="h-8 w-8 flex items-center justify-center mb-4 text-black dark:text-white"
            onClick={toggleMenu}
          >
            <X className="h-full w-full" />
          </button>
          <ul className="flex flex-col space-y-4   ">
          {menuItems.map((item, index) => {
            // if (index === 0) {
            //   return (
            //     <Link onClick={props.onScrollToRules}>
            //       <li
            //         className={`${
            //           location.pathname.startsWith("/user")
            //             ? "text-[#ff7300]"
            //             : ""
            //         } font-semibold cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#ff7300] transition-all`}
            //       >
            //         {item.name}
            //       </li>
            //     </Link>
            //   );
            // }
            if (index === 3) {
              return (
                <Link key={item.name} to={item.path}>
                  <li
                    className={`${
                      location.pathname.startsWith("/user")
                        ? "text-[#ff7300]"
                        : ""
                    } font-semibold cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#ff7300] transition-all`}
                  >
                    {item.name}
                  </li>
                </Link>
              );
            } else {
              return (
                <Link key={item.name} to={item.path}>
                  <li
                    className={`${
                      location.pathname === item.path ? "text-[#ff7300]" : ""
                    } font-semibold cursor-pointer hover:underline hover:underline-offset-8 hover:decoration-[#ff7300] transition-all`}
                  >
                    {item.name}
                  </li>
                </Link>
              );
            }
          })}
          </ul>
          {!user ? (
            <div className=" lg:flex space-x-4 mt-4">
              <Link to="/login">
                <Button className="bg-[#040a10] text-[#deedf7] dark:bg-[#deedf7] dark:text-[#081721] text-sm lg:text-base ">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#ff7300] hover:bg-orange-600 text-sm lg:text-base  ">
                  Register
                </Button>
              </Link>
            </div>
          ) : (
            <div></div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
