import React from "react";
import {
  Blinds,
  FolderKanban,
  NotebookText,
  Printer,
  Settings,
  UserRoundPen,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const sidebar = [
    { tag: UserRoundPen, title: "Edit Profile", to: "/user/editProfile" },
    { tag: Settings, title: "Change Password", to: "/user/changePassword" },
    {
      tag: FolderKanban,
      title: "Forms",
      subItems: [
        {
          tag: NotebookText,
          title: "Semester Membership",
          to: "/user/membership",
        },
        {
          tag: NotebookText,
          title: "Annual Membership",
          to: "/user/membership",
        },
      ],
    },
    { tag: Printer, title: "Print iCard", to: "/user/printCard" },
    { tag: Blinds, title: "Slot Change", to: "/user/slotChange" },
  ];
  return (
    <aside className="border-2 border-gray-300 hidden md:flex flex-col bg-white rounded-2xl ">
      {sidebar.map((sidebarItem, index) => {
        if (sidebarItem.subItems) {
          return (
            <div key={index} className="border-t py-4 px-4 w-full text-nowrap">
              <div className="flex items-center space-x-2 mb-2 w-full">
                {React.createElement(sidebarItem.tag)}
                <span>{sidebarItem.title}</span>
              </div>
              <div className="flex flex-col border-2 rounded-lg w-full">
                {sidebarItem.subItems.map((subItem, subIndex) => (
                  <Link to={subItem.to} key={subIndex} className="w-full block text-nowrap">
                    <div
                      className={`${
                        location.pathname == sidebarItem.to
                          ? "text-orange-600 hover:bg-white"
                          : "hover:bg-[#ff921f]"
                      } border-b p-3 py-4 flex items-center space-x-2 w-full duration-200 transition-all `}
                    >
                      {React.createElement(subItem.tag)}
                      <span>{subItem.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        } else {
          return (
            <Link to={sidebarItem.to} key={index} className="w-full block">
              <div
                className={`${
                  location.pathname == sidebarItem.to
                    ? "text-orange-600 hover:bg-white"
                    : "hover:bg-[#ff921f]"
                } border-t w-full py-4 px-4 flex items-center space-x-2 duration-200 transition-all`}
              >
                {React.createElement(sidebarItem.tag)}
                <span>{sidebarItem.title}</span>
              </div>
            </Link>
          );
        }
      })}
    </aside>
  );
};

export default Sidebar;
