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
import { Blinds, FolderKanban, NotebookText, Printer, Settings, UserRoundPen } from "lucide-react";

const User = () => {
  const categories = [
    "Institute Employee and Family",
    "InterHall_NSO_InterIIT",
    "PGRS and Family",
    "UG Student",
  ];
  const departments = [
    "Academy of Classical and Folk Arts",
    "Account Section",
    "Admission Office",
    "Advanced Technology Development Centre",
    "Aerospace Engineering",
    "Agricultural and Food Engineering",
    "Alumni Affairs and International Relations",
    "Architecture and Regional Planning",
    "Automobile and Transport Unit",
    "B.C Roy technology Hospital",
    "Biotechnology",
    "CCM",
    "Chemical Engineering",
    "Civil Engineering",
    "Computer Science and Engineering",
    "Electrical Engineering",
    "Electronics and Electrical Communication Engineering",
    "Geological Sciences",
    "Humanities and Social Sciences",
    "Industrial and Systems Engineering",
    "Instrumentation Engineering",
    "Mechanical Engineering",
    "Metallurgical and Materials Engineering",
    "Mining Engineering",
    "Naval Architecture and Ocean Engineering",
    "Ocean Engineering and Naval Architecture",
    "Physics",
    "Mathematics",
    "Chemistry",
    "Computer Applications",
    "Management Studies",
    "Rural Development",
    "Earth Sciences",

    "Environmental Engineering",
    "Energy Science and Engineering",
    "Engineering Design",
    "Center for Artificial Intelligence",
    "Department of Entrepreneurship",
    "Center for Rural Development and Technology",
    "School of Medical Science and Technology",
  ];
  const halls = [
    // A
    "Atal Bihari Vajpayee Hall of Residence",
    "Azad Hall of Residence",

    // B
    "B R Ambedkar Hall of Residence",
    "Bidhan Chandra Roy Hall of Residence",

    // G
    "Gokhale Hall of Residence",

    // H
    "Homi Bhabha Hall of Residence",

    // J
    "Jagdish Chandra Bose Hall of Residence",

    // L
    "Lal Bahadur Shastri Hall of Residence",
    "Lala Lajpat Rai Hall of Residence",

    // M
    "Madan Mohan Malviya Hall of Residence",
    "Megnad Saha Hall of Residence",
    "Mother Teresa Hall of Residence",

    // N
    "Nehru Hall of Residence",

    // P
    "Patel Hall of Residence",

    // R
    "Radha Krishnan Hall of Residence",
    "Rajendra Prasad Hall of Residence",
    "Rani Laxmibai Hall of Residence",

    // S
    "Sarojini Naidu / Indira Gandhi Hall of Residence",
    "Sister Nivedita Hall of Residence",

    // V
    "Vidyasagar Hall of Residence",

    // Z
    "Zakir Hussain Hall of Residence",
  ];
  const [profileImage, setProfileImage] = useState(profile);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };
  return (
    //   <Layout >

    // </Layout>
    <Layout navOpt="My Account" navOpt2="Edit Profile">
      <div className="flex flex-wrap">
        <aside className="border w-[18vw]">
          <div className="border w-full py-2 px-4 flex items-center space-x-2"><UserRoundPen></UserRoundPen>Edit Profile</div>
          <div className="border w-full py-2 px-4 flex items-center space-x-2"><Settings></Settings>Change Password</div>
          <div className="border w-full py-2 px-4">
            <div><FolderKanban></FolderKanban>Forms</div>
            <div className="flex flex-col border">
              <span className="border p-2" ><NotebookText></NotebookText>Semester Membership</span>
              <span className="border p-2"><NotebookText></NotebookText>Annual Membership</span>
              </div>
          </div>
          <div className="border w-full py-2 px-4"><Printer></Printer>Print iCard</div>
          <div className="border w-full py-2 px-4"><Blinds></Blinds>Slot Change</div>
        </aside>
        <form >
        <div className="flex flex-wrap flex-col justify-center space-y-6 px-4 w-[72vw]">
          <div className="flex flex-wrap  justify-between items-center ">
            <div className=" overflow-hidden">
              <div className="flex flex-col items-center">
                <Label className="text-orange-600 font-semibold mb-2">
                  Profile <span className="text-red-700">*</span>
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
                      required
                    />
                  </label>
                </div>
              </div>
            </div>
            {/* Profile Information */}
            <div className="flex flex-col space-y-4 w-[60vw]">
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
                  <Input type="date" className="bg-gray-100" />
                </div>
                <div className="min-w-[220px]">
                  <Label className="text-orange-600 font-semibold">
                    Roll Number <span className="text-red-500">*</span>
                  </Label>
                  <Input type="text" className="bg-gray-100" />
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
                Category <span className="text-red-500">*</span>
              </Label>
              <div className="border bg-gray-100 ">
                <Select>
                  <SelectTrigger className="min-w-[220px]">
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
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Department <span className="text-red-500">*</span>
              </Label>
              <div className="border bg-gray-100 ">
                <Select>
                  <SelectTrigger className="min-w-[220px]">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((category, index) => (
                      <SelectItem key={index} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Hall <span className="text-red-500">*</span>
              </Label>
              <div className="border bg-gray-100 ">
                <Select>
                  <SelectTrigger className="min-w-[220px]">
                    <SelectValue placeholder="Select Hall" />
                  </SelectTrigger>
                  <SelectContent>
                    {halls.map((category, index) => (
                      <SelectItem key={index} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Update Button */}
          <div className="flex flex-wrap justify-between items-center">
            <div className="min-w-[220px]">
              <Label className="text-orange-600 font-semibold">
                Room Number <span className="text-red-500">*</span>
              </Label>
              <Input type="text" className="bg-gray-100" />
            </div>
            <Button className="bg-orange-600 hover:bg-orange-700">
              Update
            </Button>
          </div>
        </div>
        </form>
       
      </div>
    </Layout>
  );
};

export default User;
