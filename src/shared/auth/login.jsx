import React from "react";
import { Link } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import image from "@/assets/loginImg.jpg"



const Login = () => {
  
 
  return (
    <div>
      
      <div className="flex flex-wrap py-4 items-center justify-center max-w-7xl mx-auto h-[100vh]">
        <div>
          <img src={image} alt="" className="h-[400px]" />
        </div>
        <form
          className="border border-gray-200 rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Login</h1>

          <div className="my-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder=""
              name="email"
              // value={input.email}
              // onChange={inputHadler}
            ></Input>
          </div>

          <div className="my-2">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder=""
              name="password"
              // value={input.password}
              // onChange={inputHadler}
            ></Input>
          </div>
          
          <Button type="submit" className="w-full my-4">
            Login
          </Button>
          <span>
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-500">
              Signup
            </Link>
          </span>
        </form>
      </div>
     
    </div>
  );
};

export default Login;