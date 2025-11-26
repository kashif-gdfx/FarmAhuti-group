import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="w-full bg-gray-50 py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 
                      grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* LEFT IMAGE */}
        <div className="relative w-full">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2070&auto=format"
            alt="Luxury Property"
            className="rounded-2xl shadow-xl w-full h-[260px] sm:h-[320px] md:h-[360px] lg:h-[420px] object-cover"
          />

          {/* Small Floating Box */}
          <div className="absolute -bottom-4 sm:-bottom-6 -left-3 sm:-left-6 bg-white 
                          rounded-xl shadow-lg p-4 sm:p-5 w-32 sm:w-40">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
              10+ Years
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              Of Excellence
            </p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            About Our Property
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
            Our premium real-estate project brings you world-class living with
            spacious rooms, elegant architecture, and a peaceful environment.
            Designed with modern luxury in mind, every sq. ft. gives you comfort,
            beauty, and a lifestyle crafted for families, investors, and professionals.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
            Our mission is to deliver homes that redefine modern living — from
            lush landscapes to high-end amenities, every detail is designed to
            improve your everyday lifestyle.
          </p>

          {/* FEATURES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-4 sm:p-5 bg-white shadow-md rounded-xl border">
              <h4 className="text-base sm:text-lg font-semibold text-gray-800">
                24/7 Security
              </h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Smart surveillance & gated access.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white shadow-md rounded-xl border">
              <h4 className="text-base sm:text-lg font-semibold text-gray-800">
                Premium Build
              </h4>
              <p className="text-xs sm:text-sm text-gray-500">
                High-quality materials & finishing.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white shadow-md rounded-xl border">
              <h4 className="text-base sm:text-lg font-semibold text-gray-800">
                Eco-Friendly
              </h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Green areas & ventilation spaces.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-white shadow-md rounded-xl border">
              <h4 className="text-base sm:text-lg font-semibold text-gray-800">
                Prime Location
              </h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Schools, malls, hospitals nearby.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;