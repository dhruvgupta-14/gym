import { Button } from "@/components/ui/button";
import React from "react";
import tsglogo from "@/assets/tsglogo.png";
import IIT_Kharagpur_Logo from "@/assets/IIT_Kharagpur_Logo.svg";
import { ArrowLeftSquare } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const user = true;
  return (
    <div className="flex flex-wrap py-4 px-6 w-full justify-between items-center">
      <div className="flex items-center space-x-4 h-16">
        <Link to='/'><img src={tsglogo} alt="TSG Logo" className="h-10 w-auto sm:h-12" /></Link>
        <img
          src={IIT_Kharagpur_Logo}
          alt="IIT Kharagpur Logo"
          className="h-10 w-auto sm:h-12"
        />
      </div>
      <div className="flex items-center space-x-4 mt-2 md:mt-0">
        {user ? (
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
          <Button className="bg-red-600 hover:bg-red-700 flex items-center text-sm md:text-base">
            <ArrowLeftSquare className="mr-2" />
            Logout
          </Button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
