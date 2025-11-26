import React from "react";
import swiming from '../../assets/swiming.jpg'
import Gym from '../../assets/Gym.jpg'
import Temple from '../../assets/Temple.jpg'
import Park from '../../assets/Park.jpg'
const Amenities = () => {
  const amenities = [
    {
      title: "Temple",
      img: Temple,
    },
    {
      title: "Open Gym",
      img: Gym
    },
    {
      title: "Private Swimming Pool",
      img: swiming
    },
    {
      title: "Park",
      img: Park
    },
  ];

  return (
    <section className="w-full bg-[#fff4e8] py-10 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* top logo + heading */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          {/* logo box */}
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#004c7f] flex items-center justify-center text-white font-bold text-xl">
              D
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-gray-800">Dravyam</p>
              <p className="text-[11px] text-gray-500">Be with us</p>
            </div>
          </div>

          <h2 className="text-2xl md:text-4xl font-extrabold tracking-wide text-gray-900 text-center flex-1">
            AMENITIES
          </h2>

          {/* right spacer so heading center rahe */}
          <div className="w-16 md:w-24" />
        </div>

        {/* cards + blue bar */}
        <div className="relative pb-10">
          {/* blue base bar */}
          <div className="absolute inset-x-0 bottom-0 h-20 md:h-24 bg-[#3b566d] rounded-t-3xl" />

          {/* cards */}
          <div className="relative z-10 flex flex-col md:flex-row gap-4 md:gap-6 justify-between">
            {amenities.map((item) => (
              <div
                key={item.title}
                className="flex-1 min-w-[150px] flex flex-col items-center"
              >
                <div className="w-full bg-white rounded-t-xl shadow-md overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-56 md:h-64 object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-sm md:text-base font-semibold text-white">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;