import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";

import Logout from "./Logout";
import Profile from "./Profile";

import {
  searchRoomsByAddress,
  searchRoomsByCity,
  searchRoomsByType,
} from "../features/rooms/roomsSlice";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); // 👈 NEW
  const [searchText, setSearchText] = useState("");

  const {user} = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ROOM_TYPES = [
    "boys",
    "girls",
    "pg",
    "hostel",
    "flat",
    "PRIVATE",
    "SHARED",
    "SINGLE",
    "ONE_BHK",
    "TWO_BHK",
    "RK",
  ];

  const handleSearch = () => {
    const text = searchText.trim().toLowerCase();
    if (!text) return;

    if (ROOM_TYPES.includes(text)) {
      dispatch(searchRoomsByType(text));
    } else if (text.length > 3) {
      dispatch(searchRoomsByAddress(text)); // NEW
    } else {
      dispatch(searchRoomsByCity(text));
    }

    navigate(`/rooms?search=${text}`);
    setIsOpen(false);
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        {/* LOGO */}
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          Apali Room
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="hover:text-blue-400 transition"
          >
            Home
          </Link>

          <Link
            to="/rooms"
            className="hover:text-blue-400 transition"
          >
            Rooms
          </Link>

          {user && (
            <Link
              to="/create-vacancy"
              className="hover:text-blue-400 transition"
            >
              Create Vacancy
            </Link>
          )}

          {/* ------------------ FIXED DROPDOWN ------------------ */}
          {user && (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="hover:text-blue-400 transition flex items-center"
              >
                Requests ▼
              </button>

              {dropdownOpen && (
                <div className="absolute top-10 bg-gray-800 shadow-lg rounded-lg p-2 w-40">
                  <Link
                    to="/requests"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-3 py-2 hover:bg-gray-700 rounded"
                  >
                    Received Requests
                  </Link>

                  <Link
                    to="/my-requests"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-3 py-2 hover:bg-gray-700 rounded"
                  >
                    Sent Requests
                  </Link>
                </div>
              )}
            </div>
          )}
          {/* ----------------------------------------------------- */}

          <Link
            to="/about"
            className="hover:text-blue-400 transition"
          >
            About
          </Link>

          <Link
            to="/services"
            className="hover:text-blue-400 transition"
          >
            Services
          </Link>

          {/* SEARCH */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="p-2 pl-10 bg-gray-800 border border-gray-700 rounded-lg text-sm 
                focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Search by city or type..."
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>

            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
            >
              Search
            </button>
          </div>

          {user && <Profile />}
          {user && <Logout />}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="white"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* ---------------- MOBILE MENU ---------------- */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-4">
          {/* Search */}
          <div className="flex items-center space-x-2">
            <div className="relative w-full">
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full p-2 pl-10 bg-gray-700 border border-gray-600 rounded-lg text-sm"
                placeholder="Search by city or type..."
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>

            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
            >
              Go
            </button>
          </div>

          <Link
            to="/"
            className="block py-2 hover:text-blue-400 transition"
          >
            Home
          </Link>
          <Link
            to="/rooms"
            className="block py-2 hover:text-blue-400 transition"
          >
            Rooms
          </Link>

          {user && (
            <>
              <Link
                to="/requests"
                className="block py-2 hover:text-blue-400 transition"
              >
                Received Requests
              </Link>
              <Link
                to="/my-requests"
                className="block py-2 hover:text-blue-400 transition"
              >
                Sent Requests
              </Link>
            </>
          )}

          <Link
            to="/about"
            className="block py-2 hover:text-blue-400 transition"
          >
            About
          </Link>
          <Link
            to="/services"
            className="block py-2 hover:text-blue-400 transition"
          >
            Services
          </Link>

          {user && <Logout />}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
