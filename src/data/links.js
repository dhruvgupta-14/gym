import { FaFacebook, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";

export const navItems = [
  { name: "Home", path: "/" },
  { name: "Rules", path: "/rules" },
  { name: "Notices", path: "/notice" },
  { name: "Contact", path: "/contact" },
  { name: "My Account", path: "/user/editProfile", match: "/user" },
];

export const quickLinks = [
  { title: "Counselling Centre", href: "http://www.counsellingcentre.iitkgp.ac.in/" },
  { title: "IIT KGP Website", href: "http://www.iitkgp.ac.in/" },
  { title: "Yellow Pages", href: "https://wiki.metakgp.org/w/Yellow_pages" },
  { title: "HMC", description: "Hall Management Centre", href: "http://www.hmc.iitkgp.ac.in/web/" },
  { title: "Library", href: "https://library.iitkgp.ac.in/" },
  { title: "ERP", href: "https://erp.iitkgp.ac.in/" },
  { title: "Your Dost", href: "https://www.yourdost.com/" },
  {
    title: "Grievance Form",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSft9FXZYvLiNt3oy0K3Iu4d6HoE830RhNWFHMXx1R4IjlhHKA/viewform",
  },
  { title: "CIC", description: "Computer & Informatics Centre", href: "http://www.cic.iitkgp.ac.in/" },
  { title: "Apna IIT", description: "Accessible on campus network", href: "http://apna.iitkgp.ac.in/" },
];

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/TSG.IITKharagpur", icon: FaFacebook },
  { label: "GitHub", href: "https://github.com/tsg-iitkgp", icon: FaGithub },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCuTNELMlkNfJxAQ2vGJIe5Q", icon: FaYoutube },
  { label: "Instagram", href: "https://www.instagram.com/tsg.iitkharagpur/", icon: FaInstagram },
];
