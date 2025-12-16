import React, { useState } from "react";
import {Clock,} from "lucide-react";
import { filters, messages } from "../../Data/MockData";



export default function FilterSection() {
  const [active, setActive] = useState("all");

  const filteredMessages =
    active === "all" ? messages : messages.filter((msg) => msg.type === active);

  return (
    <div className=" bg-gray-50 px-4 py-12 md:px-8">
      <div className=" mx-auto w-full">
        <div className="bg-white rounded-md flex items-center justify-evenly gap-1 shadow-sm">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`flex flex-wrap w-full cursor-pointer items-center gap-1 sm:gap-2 px-2 py-1.5 sm:px-4 sm:py-3 rounded-md text-sm font-medium transition whitespace-nowrap ${
                active === f.id
                  ? "bg-teal-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <f.icon className="shrink-0 w-4 h-4 sm:w-6 sm:h-6" />
              <span className="text-xs sm:text-lg font-semibold">
                {f.label}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 space-y-8">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white rounded-lg p-6 flex items-center justify-between shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start gap-4">
                <img
                  src="https://i.pravatar.cc/100"
                  alt="avatar"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm md:text-lg font-semibold text-gray-800">{msg.name}</h3>
                  <span
                    className={`text-[10px] sm:text-xs px-2 py-1 p-2 rounded-full ${msg.tagColor}`}
                  >
                    {msg.role}
                  </span>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-center items-center gap-2">
                <span className="flex items-center gap-2 text-[10px] sm:text-sm text-gray-400 whitespace-nowrap">
                  <Clock className="w-4 h-4 text-gray-500 hidden md:block md:mt-1" />2 hours ago
                </span>
                {msg.unread > 0 && (
                  <span className="w-5 h-5 text-xs flex items-center justify-center rounded-full bg-teal-500 text-white">
                    {msg.unread}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
