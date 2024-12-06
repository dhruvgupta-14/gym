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
  const gender=["Male","Female"]
  const [profileImage, setProfileImage] = useState(profile);
  const userDetail = [
    { type: "email", name: "email", title: "Email" },
    { type: "text", name: "name", title: "Name" },
    { type: "tel", name: "phoneNumber", title: "Mobile (123-456-7890)",pattern:"\d{10}" },
    {array:gender,name:"gender",title:"Gender"},
    {type:"date",name:"dateOfBirth",title:"Date of Birth"},
    {type:"text",name:"rollNo",title:"Roll Number"},
    {type:"text",name:"address",title:"Permanent Address"},
    {array:categories,name:"category",title:"Category"},
    {array:halls,name:"hall",title:"Hall"},
    {array:departments,name:"department",title:"Department"},
    {type:"text",name:"roomNo",title:"Room Number"},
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
      <div className="flex items-center w-full space-x-4 ">
        <Sidebar></Sidebar>
        <form className="flex flex-col justify-center md:space-y-6 px-4 w-full md:w-[78vw]">
          <div className="flex flex-col md:flex-row md:space-x-4 justify-between items-center space-y-2 md:space-y-0 w-full ">
            
              <div className="flex flex-col items-center">
                <span className="text-gray-600">Profile</span>
                <div className="relative w-32 h-32 border border-gray-300  overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                  <label className="absolute top-2 right-2 bg-orange-600 text-white rounded-full p-2 cursor-pointer hover:bg-orange-700 transition-colors">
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
           
            {/* Profile Information */}
            <div className="flex flex-col space-y-0 w-full md:w-[70vw] md:space-y-5">
              <div className="flex flex-col md:flex-row md:space-x-2 justify-between items-center">
                {userDetail.map((user, index) =>{
                  if(index<=2){
                    if(user.array) {
                      return (
                        <div className="w-full md:w-[32%] relative  group">
                        <select
                          
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                        >
                          {user.array.map(function (pos, index) {
                            return (
                              <option key={index} value={pos}>
                                {pos}
                              </option>
                            );
                          })}
                        </select>
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">{user.title}</label>
                      </div>
                      )
                    }else{
                      return(
                        <div
                        className="w-full md:w-[32%] relative  group"
                        key={index}
                      >
                        <input
                          type={user.type}
                          name={user.name}
                          pattern={user.pattern||""}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent  border-b-2 border-gray-900 dark:border-gray-50 dark:focus:border-orange-600 focus:outline-none  focus:border-orange-600 peer"
                          placeholder=""
                          required
                        />
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          {user.title}
                        </label>
                      </div>
                      )}
                  }})}
              </div>
              <div className="flex flex-col md:flex-row md:space-x-2 justify-between items-center">
              {userDetail.map((user, index) =>{
                  if(index>2&&index<=5){
                    if(user.array) {
                      return (
                        <div className=" md:w-[32%] relative  group w-full  group">
                        <select
                          
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                        >
                          {user.array.map(function (pos, index) {
                            return (
                              <option key={index} value={pos}>
                                {pos}
                              </option>
                            );
                          })}
                        </select>
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">{user.title}</label>
                      </div>
                      )
                    }else{
                      return(
                        <div
                        className="w-full md:w-[32%] relative  group"
                        key={index}
                      >
                        <input
                          type={user.type}
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent  border-b-2 border-gray-900 dark:border-gray-50 dark:focus:border-orange-600 focus:outline-none  focus:border-orange-600 peer"
                          placeholder=""
                          required
                        />
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          {user.title}
                        </label>
                      </div>
                      )}
                  }})}
               
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="w-full md:mb-5">
          {userDetail.map((user, index) =>{
                  if(index==6){
                    if(user.array) {
                      return (
                        <div className="w-full  relative  group">
                        <select
                          
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                        >
                          {user.array.map(function (pos, index) {
                            return (
                              <option key={index} value={pos}>
                                {pos}
                              </option>
                            );
                          })}
                        </select>
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">{user.title}</label>
                      </div>
                      )
                    }else{
                      return(
                        <div
                        className="w-full  relative  group"
                        key={index}
                      >
                        <input
                          type={user.type}
                          name={user.name}
                          pattern={user.pattern||""}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent  border-b-2 border-gray-900 dark:border-gray-50 dark:focus:border-orange-600 focus:outline-none  focus:border-orange-600 peer"
                          placeholder=""
                          required
                        />
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          {user.title}
                        </label>
                      </div>
                      )}
                  }})}
          </div>

          <div className="flex flex-col md:flex-row md:space-x-2  items-center justify-between w-full ">
          {userDetail.map((user, index) =>{
                  if(index>6&&index<=9){
                    if(user.array) {
                      return (
                        <div className="w-full relative  group">
                        <select
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-orange-500 focus:outline-none focus:ring-0 focus:border-orange-600 peer"
                        >
                          {user.array.map(function (pos, index) {
                            return (
                              <option key={index} value={pos}>
                                {pos}
                              </option>
                            );
                          })}
                        </select>
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">{user.title}</label>
                      </div>
                      )
                    }else{
                      return(
                        <div
                        className="w-full md:w-[32%] relative  group"
                        key={index}
                      >
                        <input
                          type={user.type}
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent  border-b-2 border-gray-900 dark:border-gray-50 dark:focus:border-orange-600 focus:outline-none  focus:border-orange-600 peer"
                          placeholder=""
                          required
                        />
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          {user.title}
                        </label>
                      </div>
                      )}
                  }})}
          </div>

          {/* Update Button */}
          <div className="flex flex-col md:flex-row space-y-4 md:space-x-2 md:space-y-6 justify-between items-center w-full ">
          {userDetail.map((user, index) =>{
                  if(index>9){
                    if(user.array) {
                      return (
                        <div className="w-full md:w-[32%] relative  group">
                        <select
                          
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                        >
                          {user.array.map(function (pos, index) {
                            return (
                              <option key={index} value={pos}>
                                {pos}
                              </option>
                            );
                          })}
                        </select>
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">{user.title}</label>
                      </div>
                      )
                    }else{
                      return(
                        <div
                        className="w-full md:w-[32%] relative  group"
                        key={index}
                      >
                        <input
                          type={user.type}
                          name={user.name}
                          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent  border-b-2 border-gray-900 dark:border-gray-50 dark:focus:border-orange-600 focus:outline-none  focus:border-orange-600 peer"
                          placeholder=""
                          required
                        />
                        <label className="peer-focus:font-medium absolute text-sm font-thin text-black dark:text-gray-50 duration-300 transform -translate-y-6 scale-75 top-[6px] -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-orange-600 peer-focus:dark:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                          {user.title}
                        </label>
                      </div>
                      )}
                  }})}
            <Button className="bg-orange-600 hover:bg-orange-700">
              Update
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default User;
