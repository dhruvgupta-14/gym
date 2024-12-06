import React from 'react'
import { FaFacebook, FaGithub, FaYoutube, FaInstagram } from 'react-icons/fa'
import tsglogo from "@/assets/tsglogo-removebg-preview.png";
import { Link } from 'react-router-dom';

const Footer = () => {
  const linksList = [
    {
      title: "Counselling Centre",
      to: "http://www.counsellingcentre.iitkgp.ac.in/",
    },
    {
      title: "IIT KGP Website",
      to: "http://www.iitkgp.ac.in/",
    },
    {
      title: "Yellow Pages",
      to: "https://wiki.metakgp.org/w/Yellow_pages",
    },
    {
      title: "HMC",
      description : "Hall Management Center",
      to: "http://www.hmc.iitkgp.ac.in/web/",
    },
    {
      title: "Library",
      to: "https://library.iitkgp.ac.in/", 
    },
    {
      title: "ERP",
      to: "https://erp.iitkgp.ac.in/SSOAdministration/login.htm?sessionToken=F90F79C925A0FE0DC48AE7CBFDE3D20A.worker1&requestedUrl=https://erp.iitkgp.ac.in/IIT_ERP3/",
      
    },
    {
      title: "Your Dost",
      to: "https://wiki.metakgp.org/w/Yellow_pages/",
    },
    {
      title: "Grievance Form",
      to: "https://docs.google.com/forms/d/e/1FAIpQLSft9FXZYvLiNt3oy0K3Iu4d6HoE830RhNWFHMXx1R4IjlhHKA/viewform",
    },
    {
      title: "CIC",
      to: "http://www.cic.iitkgp.ac.in/",
      description : "Computer & Informatics Center", 
    },
    {
      title:"Apna IIT",
      description:"Accesible on campus network",
      class:"tooltiptext",
      to: "http://apna.iitkgp.ac.in/",
      
    }  
  ]
  return (
    <footer className="w-full bg-[#eff5fb] text-[#081721] dark:bg-[#040a10] dark:text-[#deedf7] shadow-lg rounded-lg border-t-2 ">
      <div className="w-[95%] mx-auto flex justify-between  pb-4 flex-col lg:flex-row pt-[16px]">
        <div className="flex flex-col justify-center items-center text-center w-full lg:w-[32.5%] border-b-3 lg:border-r-3 lg:border-b-0 border-dashed border-gray-500">
          <div className=" mb-2 hidden lg:block">
            <img
              src={tsglogo}
              alt="TSG Logo"
              className='w-[100px]'
            />
          </div>
          <div className="text-black dark:text-white">
            <h2 className="text-xl">Technology Students' Gymkhana</h2>
            <p className="text-center text-lg mb-4">
              Indian Institute of Technology Kharagpur,
              <br />
              West Bengal - 721302
            </p>
          </div>
          <div className="flex justify-around w-full px-20">
            <Link
              to="https://www.facebook.com/TSG.IITKharagpur"
              className="text-black dark:text-white text-2xl hover:text-orange-500 transition ease-out duration-500"
            >
              <FaFacebook />
            </Link>
            <Link
              to="https://github.com/tsg-iitkgp"
              className="text-black dark:text-white text-2xl hover:text-orange-500 transition ease-out duration-500"
            >
              <FaGithub />
            </Link>
            <Link
              to="https://www.youtube.com/channel/UCuTNELMlkNfJxAQ2vGJIe5Q"
              className="text-black dark:text-white text-2xl hover:text-orange-500 transition ease-out duration-500"
            >
              <FaYoutube />
            </Link>
            <Link
              href="https://www.instagram.com/tsg.iitkharagpur/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="text-black dark:text-white text-2xl hover:text-orange-500 transition ease-out duration-500"
            >
              <FaInstagram />
            </Link>
          </div>
        </div>
        <div className="flex-grow p-0 grid grid-cols-2 items-center justify-around lg:border-r-3 border-b-3 lg:border-b-0 border-dashed border-gray-500">
          {linksList.map((link, index) => (
            <p key={index} className="text-center border-b-[1.5px] border-dotted border-gray-500 py-2 mb-1 relative">
              <Link to={link.to}  className="text-black dark:text-white hover:text-orange-500 capitalize">
                {link.title}
              </Link>
              {link.description && (
                <span className="absolute right-[-120%] top-1/2 transform -translate-y-1/2 w-32 bg-gray-500 text-white text-xs rounded-lg px-2 py-1 hidden group-hover:inline">
                  {link.description}
                </span>
              )}
            </p>
          ))}
        </div>
        <div className="flex flex-col justify-center items-center text-center w-full lg:w-[32.5%] font-bold text-black dark:text-white my-4 lg:my-0">
          <span className="text-3xl">We're here</span>
          <span className="text-2xl text-orange-600 mb-4">Let's talk</span>
          <Link to="/contact" className="w-1/2">
            <button className="w-full text-black dark:text-white border-2 border-orange-500 hover:bg-orange-500 rounded-xl py-2">
              Get in Touch
            </button>
          </Link>
        </div>
      </div>
      <div className="w-[70%] bg-transparent border-b border-black dark:border-white mx-auto my-[16px]"></div>
      <div className="text-center text-black dark:text-white mt-[16px]">
        <p>
          &copy; Technology Students' Gymkhana, IIT Kharagpur &diams;{' '}
         
        </p>
      </div>
    </footer>
  );
};

export default Footer;
