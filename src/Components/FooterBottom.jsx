import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';

export default function FooterBottom() {
  return (
    <footer className="w-full bg-[#3DC0BA] py-3 ">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="bg-[#3DC0BA] p-2 rounded-full text-white hover:bg-[#2fa89a] transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="bg-[#3DC0BA] p-2 rounded-full text-white hover:bg-[#2fa89a] transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="bg-[#3DC0BA] p-2 rounded-full text-white hover:bg-[#2fa89a] transition-colors">
              <Youtube size={20} />
            </a>
          </div>

          {/* Center: Copyright Text */}
          <div className="text-center md:text-left text-gray-600 text-sm">
            © 2025 Alura Interactive Inc. All rights reserved.
          </div>

          {/* Right: Back To Top Button */}
          <button className="bg-[#3DC0BA] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#2fa89a] transition-colors">
            Back To Top
          </button>
        </div>
      </div>
    </footer>
  );
}