import React from "react";
import {Link} from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#93c5fd]/12 bg-[#0b1220]/82 py-8 backdrop-blur-xl">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 text-sm text-[#d0dbef] md:grid-cols-4 lg:px-6">
        <div className="md:col-span-2">
          <p className="text-xl font-bold text-white">Apali Room</p>
          <p className="mt-2 max-w-md text-[#93a6c8]">
            Premium room discovery for students, professionals, and families.
            Search, compare, and connect with verified owners faster.
          </p>
        </div>

        <div>
          <p className="mb-2 font-semibold text-white">Explore</p>
          <div className="space-y-1 text-[#93a6c8]">
            <Link
              to="/"
              className="block transition hover:text-[#bfdbfe]"
            >
              Home
            </Link>
            <Link
              to="/rooms"
              className="block transition hover:text-[#bfdbfe]"
            >
              Rooms
            </Link>
            <Link
              to="/services"
              className="block transition hover:text-[#bfdbfe]"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="block transition hover:text-[#bfdbfe]"
            >
              About
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-2 font-semibold text-white">Contact</p>
          <div className="space-y-1 text-[#93a6c8]">
            <a
              href="mailto:support@apaliroom.com"
              className="block transition hover:text-[#bfdbfe]"
            >
              support@apaliroom.com
            </a>
            <a
              href="tel:+919876543210"
              className="block transition hover:text-[#bfdbfe]"
            >
              +91 9876543210
            </a>
            <p>India</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-7 w-full max-w-7xl border-t border-[#93c5fd]/12 px-4 pt-4 text-xs text-[#93a6c8] lg:px-6">
        © {currentYear} Apali Room. Crafted for modern rental journeys.
      </div>
    </footer>
  );
};

export default Footer;
