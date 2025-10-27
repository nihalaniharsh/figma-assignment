

import React, { useState } from "react";
import Gallery from "./Gallery";

export default function RightPanel() {
  const [active, setActive] = useState("About Me");

  return (
    <div className="flex flex-col gap-4">
     
      <div
        className="rounded-[20px] shadow-md border border-[#3A3E41] bg-[#2B2F31] w-full px-6 py-5"
        style={{ height: "316px" }}
      >
        <div className="flex gap-5">
          {/* <div className="w-12 h-12 rounded-full bg-[#00B871] flex items-center justify-center text-white font-semibold">
            M
          </div> */}

          <div className="flex-1">
   
            <div className="flex gap-2 mb-4">
              {["About Me", "Experiences", "Recommended"].map((label) => (
                <button
                  key={label}
                  onClick={() => setActive(label)}
                  className={`px-4 py-1.5 text-sm rounded-full transition ${
                    active === label
                      ? "bg-[#191B1F] text-white"
                      : "bg-[#3B3F43] text-gray-300 hover:bg-[#2f3336]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

           
            <div className="border border-[#44484c] rounded-lg bg-[#24282b] p-4 text-gray-200 text-sm leading-relaxed min-h-[160px]">
              {active === "About Me" && (
                <>
                  <p>
                    Hello! I’m Dave, your sales rep here from Salesforce. I’ve
                    been working at this awesome company for 3 years now.
                  </p>
                  <p className="mt-2 text-gray-400">
                    I was born and raised in Albany, NY & have been living in
                    Santa Carla with my wife Tiffany and our two daughters.
                  </p>
                </>
              )}
              {active === "Experiences" && <p>Experience details...</p>}
              {active === "Recommended" && <p>Recommended links/cards...</p>}
            </div>
          </div>
        </div>
      </div>

     
      <div
        className="rounded-[20px] border border-[#3A3E41] shadow-md bg-[#2B2F31] w-full px-6 py-5"
        style={{ height: "330px" }}
      >
        <Gallery />
      </div>
    </div>
  );
}
