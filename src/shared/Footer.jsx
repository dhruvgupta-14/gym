import React from 'react'
import { FaFacebook, FaGithub, FaYoutube, FaInstagram } from 'react-icons/fa'
import tsglogo from "@/assets/tsglogo.png";

const Footer = () => {
  const linksList = [
    {
      title: "Counselling Centre",
      href: "http://www.counsellingcentre.iitkgp.ac.in/",
      target: "_blank",
    },
    {
      title: "IIT KGP Website",
      href: "http://www.iitkgp.ac.in/",
      target: "_blank",
    },
    {
      title: "Yellow Pages",
      href: "https://wiki.metakgp.org/w/Yellow_pages",
      target: "_blank",
    },
    {
      title: "HMC",
      description : "Hall Management Center",
      href: "http://www.hmc.iitkgp.ac.in/web/",
      target: "_blank",
    },
    {
      title: "Library",
      href: "https://library.iitkgp.ac.in/",
      target: "_blank",  
    },
    {
      title: "ERP",
      href: "https://erp.iitkgp.ac.in/SSOAdministration/login.htm?sessionToken=F90F79C925A0FE0DC48AE7CBFDE3D20A.worker1&requestedUrl=https://erp.iitkgp.ac.in/IIT_ERP3/",
      target: "_blank",
      
    },
    {
      title: "Your Dost",
      href: "https://wiki.metakgp.org/w/Yellow_pages/",
      target: "_blank",
    },
    {
      title: "Grievance Form",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSft9FXZYvLiNt3oy0K3Iu4d6HoE830RhNWFHMXx1R4IjlhHKA/viewform",
      target: "_blank",
    },
    {
      title: "CIC",
      href: "http://www.cic.iitkgp.ac.in/",
      target: "_blank", 
      description : "Computer & Informatics Center", 
    },
    {
      title:"Apna IIT",
      description:"Accesible on campus network",
      class:"tooltiptext",
      href: "http://apna.iitkgp.ac.in/",
      target:"_blank",
    }  
  ]
  return (
    <footer className="w-full bg-black ">
      <div className="w-[95%] mx-auto flex justify-between  pb-4 flex-col lg:flex-row pt-[16px]">
        <div className="flex flex-col justify-center items-center text-center w-full lg:w-[32.5%] border-b-3 lg:border-r-3 lg:border-b-0 border-dashed border-gray-500">
          <div className=" mb-2 hidden lg:block">
            <img
              src={tsglogo}
              alt="TSG Logo"
              className='w-[100px]'
            />
          </div>
          <div className="text-white">
            <h2 className="text-xl">Technology Students' Gymkhana</h2>
            <p className="text-center text-lg mb-4">
              Indian Institute of Technology Kharagpur,
              <br />
              West Bengal - 721302
            </p>
          </div>
          <div className="flex justify-around w-full px-20">
            <a
              href="https://www.facebook.com/TSG.IITKharagpur"
              target="_blank"
              rel="noreferrer"
              className="text-white text-2xl hover:text-yellow-500 transition ease-out duration-500"
            >
              <FaFacebook />
            </a>
            <a
              href="https://github.com/tsg-iitkgp"
              target="_blank"
              rel="noreferrer"
              className="text-white text-2xl hover:text-yellow-500 transition ease-out duration-500"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.youtube.com/channel/UCuTNELMlkNfJxAQ2vGJIe5Q"
              target="_blank"
              rel="noreferrer"
              className="text-white text-2xl hover:text-yellow-500 transition ease-out duration-500"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.instagram.com/tsg.iitkharagpur/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="text-white text-2xl hover:text-yellow-500 transition ease-out duration-500"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
        <div className="flex-grow p-0 grid grid-cols-2 items-center justify-around lg:border-r-3 border-b-3 lg:border-b-0 border-dashed border-gray-500">
          {linksList.map((link, index) => (
            <p key={index} className="text-center border-b-[1.5px] border-dotted border-gray-500 py-2 mb-1 relative">
              <a href={link.href} target={link.target} rel="noreferrer" className="text-white hover:text-yellow-500 capitalize">
                {link.title}
              </a>
              {link.description && (
                <span className="absolute right-[-120%] top-1/2 transform -translate-y-1/2 w-32 bg-gray-500 text-white text-xs rounded-lg px-2 py-1 hidden group-hover:inline">
                  {link.description}
                </span>
              )}
            </p>
          ))}
        </div>
        <div className="flex flex-col justify-center items-center text-center w-full lg:w-[32.5%] font-bold text-white my-4 lg:my-0">
          <span className="text-3xl">We're here</span>
          <span className="text-2xl text-yellow-500 mb-4">Let's talk</span>
          <a href="https://gymkhana.iitkgp.ac.in/ContactUs" className="w-1/2">
            <button className="w-full text-white border-2 border-yellow-500 hover:bg-yellow-500">
              Get in Touch
            </button>
          </a>
        </div>
      </div>
      <div className="w-[70%] bg-transparent border-b border-white mx-auto my-[16px]"></div>
      <div className="text-center text-white mt-[16px]">
        <p>
          &copy; Technology Students' Gymkhana, IIT Kharagpur &diams;{' '}
         
        </p>
      </div>
    </footer>
  );
};

export default Footer;
