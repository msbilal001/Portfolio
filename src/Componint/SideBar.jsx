import {
  BriefcaseMedical,
  FileJson,
  Home,
  Leaf,
  MessageSquare,
  User,
} from "lucide-react";
import React, { useState } from "react";

const SideBar = () => {
  const [active, setActive] = useState("#home");

  const menuItems = [
    { id: "#home", icon: <Home size={30} /> },
    { id: "#services", icon: <FileJson size={30} /> },
    { id: "#price", icon: <User size={30} /> },
    { id: "#education", icon: <BriefcaseMedical size={30} /> },
    { id: "#portfolio", icon: <Leaf size={30} /> },
    { id: "#contact", icon: <MessageSquare size={30} /> },
  ];

  return (
    <div className="w-[108px] h-screen flex flex-col items-center justify-center gap-[20px] bg-[#FAFAFA] shadow-md">
      {menuItems.map((item) => (
        <a
          key={item.id}
          href={item.id}
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector(item.id)
              ?.scrollIntoView({ behavior: "smooth" });
            setActive(item.id);
          }}
        >
          <button
            className={`w-[50px] h-[50px] flex items-center justify-center rounded-full p-2 transition-all duration-300
              ${
                active === item.id
                  ? "bg-[#FFB400] text-black border shadow-2xl border-green-600"
                  : "bg-[#F0F0F6] text-gray-600 hover:bg-[#e5e5e5]"
              }`}
          >
            {item.icon}
          </button>
        </a>
      ))}
    </div>
  );
};

export default SideBar;
