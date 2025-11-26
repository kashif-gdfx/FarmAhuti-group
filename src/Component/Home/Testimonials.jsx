import React from "react";

export default function Testimonials() {
  const items = [
    {
      img: "https://niralaworldtrio.com/images/icon-2.png",
      title: "Project Location",
      subtitle: "Road widening, Patanjali-NH",
    },
    {
      img: "https://niralaworldtrio.com/images/icon-1.png",
      title: "Unit Variants",
      subtitle: "3 BHK Flats",
    },
    {
      img: "https://niralaworldtrio.com/images/icon-3.png",
      title: "Starting Price",
      subtitle: "Enquire Now",
    },
    {
      img: "https://niralaworldtrio.com/images/icon-4.png",
      title: "RERA Number",
      subtitle: "UPRERARJ7075952",
    },
  ];

  return (
    <div className="w-full py-16 px-4 md:px-10 lg:px-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <img src={item.img} alt="" className="w-16 h-16" />
            <h3 className="py-3 text-lg font-semibold">{item.title}</h3>
            <p className="text-gray-600 text-sm md:text-base">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
