import React from "react";
import navlogo from "../../src/assets/Images/navlogo.png";
import FooterBottom from "./FooterBottom";
import Vector from "../assets/Images/Vector.png";

export default function Footer() {
  const navLinks = [
    "Home",
    "About Us",
    "Dashboard",
    "Achievements",
    "Recovery Path",
    "Profile",
  ];

  return (
    <footer className="w-full bg-[#3DC0BA] py-6 px-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl px-6 md:px-10 py-5 shadow-sm relative overflow-hidden">

        <img
          src={Vector}
          alt="decor"
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-[140%] object-contain pointer-events-none z-20"
        />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-3 shrink-0">
            <img
              src={navlogo}
              alt="Logo"
              className="w-28 sm:w-32 object-contain"
            />
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm sm:text-base font-medium text-gray-700">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="hover:text-[#3DC0BA] transition whitespace-nowrap"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <FooterBottom />
    </footer>
  );
}
