import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";
import { Link } from "react-router-dom";
import tsglogo from "@/assets/tsglogo.png";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CircleChevronRight,
  Image,
  Lock,
  LockKeyhole,
  Mail,
  Phone,
  User,
  UserRound,
  UsersRound,
} from "lucide-react";

const Signup = () => {
  const categories = [
    "Institute Employee and Family",
    "InterHall_NSO_InterIIT",
    "PGRS and Family",
    "UG Student",
  ];
  return (
    <div>
      <div className="flex items-center justify-center  h-[100vh] mx-auto">
        <form
          // onSubmit={submitHandler}
          className="w-[300px] sm:w-[600px] border border-gray-200 rounded-md p-4 my-10 flex flex-col space-y-4"
        >
          <div className="flex items-center justify-center space-x-1">
            <img src={tsglogo} alt="" className="w-20" />
          </div>
          <h1 className="font-bold text-3xl text-center my-2 space-x-1">Sign up</h1>
          <div className="my-2 flex items-center">
            <UsersRound></UsersRound>
            <Select>
              <SelectTrigger className="min-w-[180px]">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category, index) => (
                  <SelectItem key={index} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <User />
            <Input
              type="text"
              placeholder="Full Name"
              name="fullName"
              // value={input.fullName}
              // onChange={inputHadler}
            ></Input>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <Mail></Mail>
            <Input
              type="email"
              placeholder="Email"
              name="email"
              // value={input.email}
              // onChange={inputHadler}
            ></Input>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <Phone></Phone>
            <Input
              type="tel"
              placeholder="Mobile"
              name="phoneNumber"
              // value={input.phoneNumber}
              // onChange={inputHadler}
            ></Input>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <CircleChevronRight></CircleChevronRight>
            <Select className="my-2">
              <SelectTrigger className="min-w-[180px]">
                <SelectValue placeholder="Select Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <Lock></Lock>
            <Input
              type="password"
              placeholder="Password"
              name="password"
              // value={input.password}
              // onChange={inputHadler}
            ></Input>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <LockKeyhole></LockKeyhole>
            <Input
              type="password"
              placeholder="Confirm Password"
              name="password"
              // value={input.password}
              // onChange={inputHadler}
            ></Input>
          </div>
          <div className="my-2 flex items-center space-x-1">
            <Image></Image>
            <Input type="file" placeholder="Profile" accept="image/*" ></Input>
          </div>

          <Button type="submit" className="w-full my-4">
            Signup
          </Button>
          <span>
            Already have an account?
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </span>
        </form>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default Signup;
