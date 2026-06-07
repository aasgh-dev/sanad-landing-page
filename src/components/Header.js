import React, { useState } from "react";
import logo from "../assets/logo_svg.svg";
export default function Header() {
  const [activeItem, setActiveItem] = useState(null);

  const menuItems = [
    { text: "عن سَنَد", link: "#" },
    { text: "لماذا سَنَد", link: "#" },
    { text: "المنتجات", link: "#" },
    { text: "آراء العملاء", link: "#" },
    { text: "الأسئلة الشائعة", link: "#" },
    { text: "سياسة الخصوصية", link: "#" },
    { text: "شروط الاستخدام", link: "#" },
  ];

  const handleItemClick = (index) => {
    setActiveItem(index);
  };

  return (
    <nav className="bg-white p-4 flex items-center justify-between shadow-md">
      <div className="flex items-center space-x-4 ml-4">
        <a href="/" className="flex items-center text-[#234149]">
          <img src={logo} alt="sanad logo" className="h-13 w-auto mr-2" />
        </a>
      </div>

      <div className="hidden md:flex flex-grow items-center justify-center space-x-4">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className={`text-[#234149] hover:text-[#1a3137] transition duration-300 p-1 ${
              activeItem === index ? "font-bold" : ""
            }`}
            onClick={() => handleItemClick(index)}
          >
            {item.text}
          </a>
        ))}
      </div>

      <div>
        <button className="bg-gradient-to-l from-[#114a54] to-[#1e7c8a] text-white font-medium px-8 py-3 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
          سجل{" "}
        </button>
      </div>
    </nav>
  );
}
