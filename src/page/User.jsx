import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Layout from "@/shared/Layout";
import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import profile from "@/assets/profile-icon-design-free-vector.jpg";
import { Button } from "@/components/ui/button";

const User = () => {
  const [profileImage, setProfileImage] = useState(profile);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };
  return (
    <Layout navOpt2="My Account" navOpt="Edit Profile">
    <div className="flex flex-wrap flex-col justify-center space-y-6">

      <div className="flex flex-wrap py-4 justify-between items-center ">
        <div className=" w-[20vw] overflow-hidden">
          <div className="flex flex-col items-center">
          <Label className="text-orange-600 font-semibold mb-3">
                Profile <span className="text-red-500">*</span>
              </Label>
            <div className="relative w-32 h-32 border border-gray-300 rounded-md overflow-hidden">
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              <label className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-2 cursor-pointer hover:bg-blue-700 transition-colors">
                <FaEdit className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
        {/* Profile Information */}
        <div className="flex flex-col w-[70vw] space-y-4">
          <div className="flex flex-wrap justify-between items-center">
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input type="email" className="bg-gray-100" />
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input type="text" className="bg-gray-100" />
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Mobile <span className="text-red-500">*</span>
              </Label>
              <Input type="tel" className="bg-gray-100" />
            </div>
          </div>
          <div className="flex flex-wrap justify-between items-center">
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Gender <span className="text-red-500">*</span>
              </Label>
              <div className="border bg-gray-100 ">
              <Select>
                <SelectTrigger className="min-w-[220px]">
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
              </div>
             
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                DOB <span className="text-red-500">*</span>
              </Label>
              <Input type="date"  className="bg-gray-100" />
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Age <span className="text-red-500">*</span>
              </Label>
              <Input type="number"  className="bg-gray-100" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Address Section */}
      <div>
        <Label className="text-orange-600 font-semibold">
          Permanent Address <span className="text-red-500">*</span>
        </Label>
        <Input type="text" className="h-[100px]  bg-gray-100" />
      </div>
      <div className="flex flex-wrap justify-between items-center">
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input type="email" />
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input type="text" />
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Mobile <span className="text-red-500">*</span>
              </Label>
              <Input type="tel" />
            </div>
          </div>
          <div className="flex flex-wrap justify-between items-center">
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Gender <span className="text-red-500">*</span>
              </Label>
              <Select>
                <SelectTrigger className="min-w-[220px]">
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                DOB <span className="text-red-500">*</span>
              </Label>
              <Input type="date" />
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Age <span className="text-red-500">*</span>
              </Label>
              <Input type="number" />
            </div>
          </div>
      {/* Update Button */}
      <div >
        <Button className="bg-orange-600 hover:bg-orange-700">Update</Button>
      </div>
    </div>
  </Layout>
  );
};

export default User;
