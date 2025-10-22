import Layout from "@/shared/Layout";
import Sidebar from "@/shared/Sidebar";
import React from "react";

const ChangePassword = () => {
  return (
    <Layout navOpt="My Account" navOpt2="Update Your Password">
      <div className=" flex flex-row bg-gray-50 gap-8 w-[100vw] p-5 ">
        <Sidebar></Sidebar>
        <form className="flex  flex-col gap-3 w-full">
          <div className="flex flex-col lg:flex-row gap-3 w-full">
            <div className="flex flex-col w-full lg:w-[30%] ">
              <h1 className="text-gray-700 px-2">Current Password</h1>
              <input
                type="password"
                required
                className="border-2 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col w-full lg:w-[30%] ">
              <h1 className="text-gray-700 px-2">New Password</h1>
              <input
                type="password"
                required
                className="border-2 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col w-full lg:w-[30%]">
              <h1 className="text-gray-700 px-2">Confirm Password</h1>
              <input
                type="password"
                required
                className="border-2 rounded-lg p-2"
              />
            </div>
          </div>
          <div>
            <button className="bg-orange-500 py-2 px-3 rounded-xl hover:bg-orange-600 text-gray-50">
              Update
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default ChangePassword;
