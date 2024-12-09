import image from "@/assets/tsgBackground.jpg";
import Layout from "@/shared/Layout";
import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import profile from "@/assets/profile-icon-design-free-vector-removebg-preview.png";
import { Button } from "@/components/ui/button";
import Sidebar from "@/shared/Sidebar";

const User = () => {
  const categories = [
    "Category",
    "Institute Employee and Family",
    "InterHall_NSO_InterIIT",
    "PGRS and Family",
    "UG Student",
  ];
  const departments = [
    "Departments",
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
    "Hall",
    "Atal Bihari Vajpayee Hall of Residence",
    "Azad Hall of Residence",
    "B R Ambedkar Hall of Residence",
    "Bidhan Chandra Roy Hall of Residence",
    "Gokhale Hall of Residence",
    "Homi Bhabha Hall of Residence",
    "Jagdish Chandra Bose Hall of Residence",
    "Lal Bahadur Shastri Hall of Residence",
    "Lala Lajpat Rai Hall of Residence",
    "Madan Mohan Malviya Hall of Residence",
    "Megnad Saha Hall of Residence",
    "Mother Teresa Hall of Residence",
    "Nehru Hall of Residence",
    "Patel Hall of Residence",
    "Radha Krishnan Hall of Residence",
    "Rajendra Prasad Hall of Residence",
    "Rani Laxmibai Hall of Residence",
    "Sarojini Naidu / Indira Gandhi Hall of Residence",
    "Sister Nivedita Hall of Residence",
    "Vidyasagar Hall of Residence",
    "Zakir Hussain Hall of Residence",
  ];
  const gender = ["Male", "Female"];
  const [profileImage, setProfileImage] = useState(profile);
  const userDetail = [
    { type: "email", name: "email", title: "Email" },
    { type: "text", name: "name", title: "Name" },
    {
      type: "tel",
      name: "phoneNumber",
      title: "Mobile (123-456-7890)",
      pattern: "d{10}",
    },
    { array: gender, name: "gender", title: "Gender" },
    { type: "date", name: "dateOfBirth", title: "Date of Birth" },
    { type: "text", name: "rollNo", title: "Roll Number" },
    { type: "text", name: "address", title: "Permanent Address" },
    { array: categories, name: "category", title: "Category" },
    { array: halls, name: "hall", title: "Hall" },
    { array: departments, name: "department", title: "Department" },
    { type: "text", name: "roomNo", title: "Room Number" },
  ];
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };
  return (
    <Layout navOpt="My Account" navOpt2="Edit Profile">
      <div className=" flex flex-row  gap-4  bg-gray-50 items-center justify-center w-[100vw] ">
        <Sidebar></Sidebar>
        <form>
          <div className="flex gap-3">
            <div className="relative w-36 h-36 border rounded-full border-gray-300  overflow-hidden">
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full  object-cover"
              />
              <label className="absolute bottom-6 right-3 text-gray-400 rounded-full  cursor-pointer  transition-colors z-50">
                <FaEdit className="w-8 h-8 " />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  required
                />
              </label>
            </div>
            <div className="flex flex-col gap-2 py-2 ">
              <h1 className="text-2xl font-bold">Profile</h1>
              <p className="text-base text-gray-400">Update your personal information</p>
            </div>
          </div>
          <div className="grids">

          </div>
        </form>
      </div>
    </Layout>
  );
};

export default User;
