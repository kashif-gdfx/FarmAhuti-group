import React from "react";
import Photo4 from "../../assets/Photo4.jpg";
import Photo5 from "../../assets/Photo5.jpg";
import Photo6 from "../../assets/Photo6.jpg";

export default function Gallery() {
  const cards = [
    {
      img: Photo4,
      title: "A Modern Space for Timeless Living",
      desc: "A premium residential experience designed with elegance, comfort, and functionality — built for families who deserve more than just a house.",
      object: "object-center",
    },
    {
      img: Photo5,
      title: "Premium Residential Property",
      desc: "Designed to offer comfort, security, and convenience—making every moment memorable.",
      object: "object-right",
    },
    {
      img: Photo6,
      title: "Smart Homes for Smart Living",
      desc: "Modern architecture, secure environment, and world-class amenities — crafted for the life you imagined.",
      object: "object-center",
    },
  ];

  return (
    <section
      id="gallery"
      className="w-full py-16 px-4 md:px-10 lg:px-20 my-10"
    >
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold">
          Our Latest Creations
        </h1>
        <p className="text-sm md:text-base text-slate-500 mt-2">
          A visual collection of our most recent works – each piece crafted with
          intention, emotion, and style.
        </p>
      </div>

      {/* Gallery Cards */}
      <div className="mt-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="relative group h-72 sm:h-80 lg:h-[400px] overflow-hidden rounded-xl shadow-md cursor-pointer"
          >
            <img
              src={card.img}
              alt={card.title}
              className={`w-full h-full ${card.object} object-cover transition-transform duration-700 group-hover:scale-110`}
            />

            {/* Overlay */}
            <div
              className="
                absolute inset-0
                flex flex-col justify-end
                p-5 sm:p-6
                text-white
                bg-black/40
                opacity-100
                md:opacity-0
                md:bg-black/50
                md:group-hover:opacity-100
                transition-all duration-300
              "
            >
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">
                {card.title}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
