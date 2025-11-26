// ContactSection.jsx

// src/Component/Home/ContactForm.jsx
import React from "react";

import header from '../../assets/header.png'
const Contact = () => {
  return (
    <div className="w-full bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Image Section */}
        <div className="w-full h-full">
          <img
            src={header}
            alt="property"
            className="w-full h-[850px]  object-contain rounded-2xl shadow-xl"
          />
        </div>

        {/* Right Form Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Property Inquiry Form
          </h2>
          <p className="text-gray-600 mb-6">
            Fill out the details below to get complete pricing, floor plan,
            brochure & exact property information.
          </p>

          <form className="space-y-5">

            {/* Name */}
            <div>
              <label className="text-gray-700 font-semibold">Full Name</label>
              <input
                type="text"
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter your name"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-gray-700 font-semibold">Mobile Number</label>
              <input
                type="number"
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-700 font-semibold">Email Address</label>
              <input
                type="email"
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter your email"
              />
            </div>

            {/* Property Price */}
            <div>
              <label className="text-gray-700 font-semibold">Budget (₹)</label>
              <input
                type="text"
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Ex: 50 Lac - 1 Cr"
              />
            </div>

            {/* Size */}
            <div>
              <label className="text-gray-700 font-semibold">
                Required Size (Sq. Ft.)
              </label>
              <input
                type="text"
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Ex: 1200 - 1800 Sqft"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-gray-700 font-semibold">Message</label>
              <textarea
                rows="3"
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg text-lg font-semibold shadow-lg transition"
            >
              Submit Inquiry
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Contact;