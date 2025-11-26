// src/components/LocationNearby.jsx

import React from "react";
import Photo1 from '../../assets/Laxmanjhula.jpg'
import Photo3 from '../../assets/Photo3.jpg'
import iit from '../../assets/iit.jpg'
import Mediterian from '../../assets/Mediterian.jpg'
import Aaurvedic from '../../assets/Aayurvedic.png'
const Location = () => {
  return (
    <section className="w-full bg-[#f3f5f7]">
 



      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">

        {/* ========== TOP DISTANCE / LOCATION BLOCK ========== */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex flex-col md:flex-row">

            {/* Left blue/logo area */}
            <div className="md:w-1/4 bg-[#004c7f] flex items-center justify-center p-6">
              <div className="bg-white rounded-md px-4 py-3 flex items-center gap-2">
                <div className="w-10 h-10 rounded-full border-2 border-[#004c7f] flex items-center justify-center text-xs font-bold text-[#004c7f]">
                  D
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-[#004c7f]">
                    Dravyam
                  </p>
                  <p className="text-[11px] text-gray-500">Be with us</p>
                </div>
              </div>
            </div>

            {/* Right distances area */}
            <div className="md:w-3/4 bg-[#ffeede] px-6 py-6 md:px-10 md:py-8 flex flex-col md:flex-row gap-6">
              {/* Left list */}
              <ul className="flex-1 space-y-1 text-sm md:text-base font-medium">
                <li>
                  <span className="text-red-600 font-bold">2 Km </span>
                  <span>From Delhi - Dehradun Expressway</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">12 Km </span>
                  <span>From Mansa Devi &amp; Chandi Devi</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">2 Km </span>
                  <span>From Patanjali University</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">5 Km </span>
                  <span>From Proposed Airport</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">5 Hotels </span>
                  <span>From 3 Km Vicinity</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">0.5 Km </span>
                  <span>From Uttam Distillery</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">3 Km </span>
                  <span>From Sidkul Industrial Area</span>
                </li>
              </ul>

              {/* Middle pin graphics (desktop only) */}
              <div className="hidden md:flex items-center justify-center">
                <div className="relative w-20 h-28">
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-16 h-16 bg-red-500 rounded-full shadow-md" />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-2 h-10 bg-red-500 rounded-full" />
                </div>
              </div>

              {/* Right list */}
              <ul className="flex-1 space-y-1 text-sm md:text-base font-medium">
                <li>
                  <span className="text-red-600 font-bold">1.5 Km </span>
                  <span>From Patanjali Medical College</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">12 Km </span>
                  <span>From Har ki Podi</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">12 Km </span>
                  <span>From IIT Roorkee</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">1 Km </span>
                  <span>From Public school</span>
                </li>
                <li>
                  <span className="text-red-600 font-bold">2 Km </span>
                  <span>From Bijnor</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ========== NEAR BY HEADING + FIRST GRID ========== */}
        <div className="bg-white rounded-lg shadow-md px-4 py-8 md:px-8 md:py-10 space-y-6">

          {/* Heading */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-14 h-14 rounded-full bg-[#004c7f] flex items-center justify-center text-white font-bold text-xl">
              D
            </div>
            <div>
              <p className="text-xs uppercase text-gray-500 tracking-[0.2em]">
                Dravyam
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#004c7f] leading-none">
                NEAR BY ..
              </h2>
              <div className="mt-1 h-0.5 w-16 bg-[#004c7f]" />
            </div>
          </div>

          {/* Grid: left big card + right 2x2 cards */}
          <div className="grid md:grid-cols-[1.4fr,2fr] gap-6">
            {/* Big left card */}
            <div className="border border-[#d1e3ff] rounded-xl overflow-hidden">
              <div className="h-56 md:h-64 w-full">
                <img
                  src={Photo3}
                  alt="Har ki Pauri"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3 bg-white">
                <p className="text-lg md:text-xl font-bold text-[#004c7f]">
                  Har ki Pauri
                </p>
              </div>
            </div>

            {/* Right 2x2 grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Card 1 */}
              <div className="border border-[#d1e3ff] rounded-xl overflow-x-hidden">
                <div className="h-32 md:h-36">
                  <img
                    src={Photo1}
                    alt="Laxman Jhula"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 bg-white">
                  <p className="text-sm font-semibold text-gray-800">
                    Laxman Jhula
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="border border-[#d1e3ff] rounded-xl overflow-x-hidden">
                <div className="h-32 md:h-36">
                  <img
                    src={iit}
                    alt="IIT Roorkee"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 bg-white">
                  <p className="text-sm font-semibold text-gray-800">
                    IIT Roorkee
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="border border-[#d1e3ff] rounded-xl overflow-x-hidden">
                <div className="h-32 md:h-36">
                  <img
                    src={Mediterian}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 bg-white">
                  <p className="text-sm font-semibold text-gray-800">
                    Meditation &amp; Wellness centres
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="border border-[#d1e3ff] rounded-xl overflow-hidden">
                <div className="h-32 md:h-36">
                  <img
                    src={Aaurvedic}
                    alt="India's Top Ayurvedic College"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 bg-white">
                  <p className="text-sm font-semibold text-gray-800">
                    India&apos;s Top Ayurvedic College
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========== SECOND NEARBY GRID ========== */}
      </div>
    </section>
  );
};

export default Location;