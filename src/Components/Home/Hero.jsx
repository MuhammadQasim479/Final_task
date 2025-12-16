import React from "react";
import herobg from "../../assets/Images/herobg.png";
import { MessageSquareText, Plus, Search } from "lucide-react";

const Hero = () => {
  return (
    <div className="w-full  bg-gray-50">
      <div
        className="w-full h-[360px] sm:h-[400px] md:h-[480px] bg-no-repeat bg-center overflow-hidden bg-cover lg:bg-contain"
        style={{ backgroundImage: `url(${herobg})` }}
      >
        <div className="flex flex-col items-center justify-center h-full text-center px-4 space-y-4">
          <MessageSquareText  className="text-white w-8 h-8 sm:w-10 sm:h-10" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white">
            Messages
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-white font-medium">
            Connect with your support network
          </p>
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="bg-white shadow-md rounded-xl p-4 sm:p-8 md:p-12 -mt-16 sm:-mt-28">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 md:gap-6">
            
            <div className="flex items-center w-full sm:w-1/2 gap-3 px-4 py-3 rounded-full ring-2 ring-gray-200">
              <Search className="text-[#3DC0BA] w-5 h-5 shrink-0" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full outline-none text-sm md:text-base"
              />
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#3DC0BA] text-white px-6 py-3 rounded-full text-sm md:text-base font-medium hover:opacity-90 transition">
              <Plus className="w-5 h-5" />
              New Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
