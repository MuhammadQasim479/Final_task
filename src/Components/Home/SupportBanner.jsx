
import React from "react";
import Vector from "../../assets/Images/Vector.png";
import { Headphones } from "lucide-react";

export default function SupportBanner() {
  return (
    <div className="w-full sm:w-[88vw] mx-auto px-4 pb-7">
      <div className="bg-blue-50 rounded-xl p-4 shadow-xl">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">          
          <div className="flex items-start sm:items-center gap-4 flex-1">
            <div className="bg-white p-4 rounded-full shrink-0">
              <Headphones size={26} className="text-green-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg md:text-xl">
                Need Support?
              </h3>
              <p className="text-gray-700 mt-1 text-sm sm:text-base md:text-lg leading-relaxed">
                Remember, your support network is here to help you succeed in
                your recovery journey.
              </p>
            </div>
          </div>
          <div className="w-full md:w-auto flex items-center justify-center sm:justify-end">
            <img
              src={Vector}
              alt="Support Illustration"
              className="
                w-35
                sm:w-43
                md:w-48
                lg:w-52
                h-auto
                object-contain
              "
            />
          </div>

        </div>
      </div>
    </div>
  );
}
