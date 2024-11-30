import { Button } from "@/components/ui/button";
import React, {  useState } from "react";
import tsglogo from "@/assets/tsglogo.png";
import IIT_Kharagpur_Logo from "@/assets/IIT_Kharagpur_Logo.svg";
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
  const [user, setUser] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const menuItems = [
    { name: "RULES & REGULATIONS", path: "/rules&regulation" },
    { name: "NOTICES", path: "/notice" },
    { name: "IMPORTANT INFO", path: "/importantInfo" },
    { name: "CONTACT", path: "/contact" },
    { name: "MY ACCOUNT", path: "/user" },
  ];
  

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`flex flex-wrap py-4 px-6 w-full justify-between items-center`}>
      <div className="flex items-center space-x-5">
        {/* Hamburger Icon for mobile view */}
        <button
          className="lg:hidden h-10 w-10 flex items-center justify-center"
          onClick={toggleMenu}
        >
          <Menu className="h-full w-full" />
        </button>

        {/* Logo Section */}
        <div className="flex items-center space-x-4 h-16">
          <Link to="/">
            <img src={tsglogo} alt="TSG Logo" className="h-10 w-auto sm:h-12" />
          </Link>
          <img
            src={IIT_Kharagpur_Logo}
            alt="IIT Kharagpur Logo"
            className="h-10 w-auto sm:h-12"
          />
        </div>

        {/* Desktop Menu - visible on large screens */}
        <ul className="hidden lg:flex items-center justify-center space-x-3">
        {menuItems.map((item) => (
          <Link key={item.name} to={item.path}>
            <li
              className={`${
                location.pathname === item.path ? "text-orange-600" : "text-black dark:text-white"
              } font-semibold cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-orange-500 transition-all`}
            >
              {item.name}
            </li>
          </Link>
        ))}
        </ul>
      </div>

      {/* Login/Register or Logout Button */}
      <div className="flex items-center space-x-4 mt-2 md:mt-0 mr-7">
        <DarkModeToggle></DarkModeToggle>
        {!user ? (
          <div className="flex space-x-4">
            <Link to="/login">
              <Button className="text-sm md:text-base">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-red-600 hover:bg-red-700 text-sm md:text-base">
                Register
              </Button>
            </Link>
          </div>
        ) : (
          <Popover className="mx-10">
            <PopoverTrigger>
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
              </Avatar>
            </PopoverTrigger>
            <PopoverContent className="flex flex-col w-[200px] p-0">
              <Link to="/user">
                <Button className="bg-white text-black hover:text-orange-600 hover:bg-white border w-full">
                  <UserRoundPen></UserRoundPen>My Profile
                </Button>
              </Link>
              <Link>
                {" "}
                <Button className="bg-white text-black hover:text-orange-600 hover:bg-white border w-full ">
                  <Settings></Settings>Change Password
                </Button>
              </Link>
              <Button
                className="bg-white text-black hover:text-orange-600 hover:bg-white border w-full"
                onClick={() => setUser(false)}
              >
                <LogOut></LogOut>Logout
              </Button>
            </PopoverContent>
          </Popover>
        )}
      </div>

      {/* Mobile Menu - shown only when isOpen is true */}
      {isOpen && (
        <div className="lg:hidden fixed top-0 left-0 right-0 bg-white z-50 p-6 shadow-lg">
          <button
            className="h-10 w-10 flex items-center justify-center mb-4"
            onClick={toggleMenu}
          >
            <X className="h-full w-full" />
          </button>
          <ul className="flex flex-col space-y-4">
            <li className="text-black font-semibold cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-orange-500 transition-all">
              RULES & REGULATIONS
            </li>
            <li className="text-black font-semibold cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-orange-500 transition-all">
              NOTICE
            </li>
            <li className="text-black font-semibold cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-orange-500 transition-all">
              IMPORTANT INFO
            </li>
            <li className="text-black font-semibold cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-orange-500 transition-all">
              CONTACT
            </li>
            <li className="text-black font-semibold cursor-pointer hover:underline hover:underline-offset-4 hover:decoration-orange-500 transition-all">
              MY ACCOUNT
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
