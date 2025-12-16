import React, { useState } from "react";
import { Link } from "react-router-dom";
import navlogo from "../../src/assets/Images/navlogo.png";
import { LogOut, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Achievements", href: "/achievements" },
    { name: "Recovery Path", href: "/recoverypath" },
    { name: "Plan", href: "/plan" },
    { name: "Profile", href: "/profile" },
    { name: "Contact Us", href: "/contactus" },
  ];

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="w-full mx-auto px-3 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 mt-1">
            <img
              src={navlogo}
              alt="Alura Reset"
              className="h-24 w-auto object-contain"
            />
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm font-medium text-gray-600 hover:text-[#3DC0BA] transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <button className="hidden lg:flex items-center gap-2 cursor-pointer bg-[#DA5552] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#e34441] transition">
            <LogOut size={18} />
            Sign Out
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-gray-700"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden bg-white shadow-md border-t">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setOpen(false)}
                className="text-gray-700 font-medium hover:text-[#3DC0BA] transition"
              >
                {item.name}
              </Link>
            ))}

            <button className="flex items-center gap-2 bg-[#DA5552] p-2 rounded-full w-fit text-white font-medium mt-2">
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
