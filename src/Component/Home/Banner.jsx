import { useState } from "react";
import Logo from "../../assets/Logo.jpg";

export default function Banner() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Bar */}
      <div className="w-full py-2 text-white text-center bg-gray-800 text-[10px] sm:text-xs md:text-sm">
        <p className="px-4">
          info@aahuti.group.com • +91 98798xxxxxx
        </p>
      </div>

      {/* Navbar */}
      <nav className="relative flex items-center justify-between w-full py-3 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 bg-blue-500 text-white shadow-md">
        {/* Logo */}
        <a href="#banner" className="flex-shrink-0">
          <img src={Logo} alt="Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm lg:text-lg font-medium">
          <a href="#banner" className="hover:text-gray-200 transition">Home</a>
          <a href="#about" className="hover:text-gray-200 transition">About</a>
          <a href="#location" className="hover:text-gray-200 transition">Location</a>
          <a href="#amenities" className="hover:text-gray-200 transition">Amenities</a>
          <a href="#gallery" className="hover:text-gray-200 transition">Gallery</a>
        </div>

        {/* Desktop Contact Button */}
        <a href="#contact" className="hidden md:block">
          <button className="px-5 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 active:scale-95 transition">
            Contact Us
          </button>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {/* Icon change on open / close (optional but looks better) */}
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M18 6 6 18" />
              <path d="M6 6 18 18" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div className="absolute top-full left-0 w-full bg-blue-500/95 text-white flex flex-col items-center gap-4 py-4 text-base font-medium shadow-lg md:hidden">
            <a href="#banner" onClick={() => setOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
            <a href="#location" onClick={() => setOpen(false)}>
              Location
            </a>
            <a href="#amenities" onClick={() => setOpen(false)}>
              Amenities
            </a>
            <a href="#gallery" onClick={() => setOpen(false)}>
              Gallery
            </a>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
            >
              <button className="mt-2 px-6 py-2 bg-white text-black rounded-full">
                Contact Us
              </button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
