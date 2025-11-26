import { useState, useEffect } from "react";
import Photo1 from "../../assets/Photo1.jpg";

const slides = [
  {
    image: Photo1,
    title: "Beautiful Nature",
    subtitle: "Experience the beauty of mountains",
  },
  {
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Adventure Time",
    subtitle: "Explore the world like never before",
  },
  {
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
    title: "Peaceful Moments",
    subtitle: "Find peace in every sunrise",
  },
];

export default function Herosection() {
  const [current, setCurrent] = useState(0);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    // Ye section "#banner" hai, navbar ke anchor ke liye
    <section
      id="banner"
      className="relative w-full overflow-x-hidden pt-[88px] sm:pt-[96px]"
    >
      {/* Hero Height: devices ke hisaab se */}
      <div className="relative w-full h-[75vh] sm:h-[80vh] md:h-[90vh] lg:h-[calc(100vh-96px)]">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Text content only on active slide */}
            {index === current && (
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
                <h1
                  className="
                    text-2xl
                    sm:text-4xl
                    md:text-5xl
                    lg:text-6xl
                    xl:text-7xl
                    font-bold
                    leading-snug
                    drop-shadow-2xl
                    max-w-[90%]
                  "
                >
                  {slide.title}
                </h1>

                <p
                  className="
                    mt-3
                    text-sm
                    sm:text-base
                    md:text-lg
                    lg:text-2xl
                    drop-shadow-xl
                    max-w-[85%]
                  "
                >
                  {slide.subtitle}
                </p>

                {/* Button (desktop only) */}
                <button className="hidden md:inline-block mt-6 px-8 py-3 bg-blue-600 text-white rounded-full text-lg hover:bg-blue-700 transition">
                  Explore Now
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Left Arrow */}
        <button
          onClick={() =>
            setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
          }
          className="
            absolute top-1/2 left-2 sm:left-6
            -translate-y-1/2
            text-white bg-black/30
            p-1.5 sm:p-3
            rounded-full
            text-lg sm:text-3xl
          "
        >
          ❮
        </button>

        {/* Right Arrow */}
        <button
          onClick={() =>
            setCurrent((prev) =>
              prev === slides.length - 1 ? 0 : prev + 1
            )
          }
          className="
            absolute top-1/2 right-2 sm:right-6
            -translate-y-1/2
            text-white bg-black/30
            p-1.5 sm:p-3
            rounded-full
            text-lg sm:text-3xl
          "
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-1.5 sm:space-x-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition ${
                idx === current ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
