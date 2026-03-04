import React, {useState} from "react";
import {Link, NavLink, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";

import Logout from "./Logout";
import Profile from "./Profile";

import {
  searchRoomsByAddress,
  searchRoomsByCity,
  searchRoomsByType,
} from "../features/rooms/roomsSlice";

const navItems = [
  {to: "/", label: "Home"},
  {to: "/rooms", label: "Rooms"},
  {to: "/about", label: "About"},
  {to: "/services", label: "Services"},
];

const ROOM_TYPES = [
  "boys",
  "girls",
  "pg",
  "hostel",
  "flat",
  "family",
  "private",
  "shared",
  "single",
  "one_bhk",
  "two_bhk",
  "rk",
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const {user} = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = () => {
    const text = searchText.trim().toLowerCase();
    if (!text) return;

    if (ROOM_TYPES.includes(text)) {
      dispatch(searchRoomsByType(text));
    } else if (text.length > 3) {
      dispatch(searchRoomsByAddress(text));
    } else {
      dispatch(searchRoomsByCity(text));
    }

    navigate(`/rooms?search=${text}`);
    setIsOpen(false);
  };

  const linkClass = ({isActive}) =>
    `rounded-full px-3 py-1.5 text-sm font-semibold transition ${
      isActive
        ? "bg-[#60a5fa]/18 text-[#bfdbfe]"
        : "text-[#dbe7fa] hover:bg-[#334155]/30 hover:text-[#eff6ff]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-[#93c5fd]/18 bg-[#0b1220]/88 shadow-[0_10px_25px_rgba(0,0,0,0.25)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#93c5fd] to-[#60a5fa] text-lg font-black text-[#0f172a]">
            A
          </span>
          <div>
            <p className="text-lg font-extrabold tracking-wide text-white">
              Apali Room
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#93a6c8]">
              Curated Rental Living
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}

          {user && (
            <NavLink
              to="/create-vacancy"
              className={linkClass}
            >
              Create Vacancy
            </NavLink>
          )}

          {user && (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-[#dbe7fa] transition hover:bg-[#334155]/30 hover:text-[#eff6ff]"
              >
                Requests
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-11 w-52 rounded-xl border border-[#93c5fd]/18 bg-[#0f172a]/95 p-2 shadow-2xl">
                  <NavLink
                    to="/requests"
                    onClick={() => setDropdownOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-[#e8f1ff] transition hover:bg-[#334155]/30"
                  >
                    Received Requests
                  </NavLink>
                  <NavLink
                    to="/my-requests"
                    onClick={() => setDropdownOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-[#e8f1ff] transition hover:bg-[#334155]/30"
                  >
                    Sent Requests
                  </NavLink>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative w-64">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="premium-input input-with-icon py-2 pr-3 text-sm"
              placeholder="Search city, address, or type"
            />
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#93a6c8]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
              />
              <line
                x1="20"
                y1="20"
                x2="16.65"
                y2="16.65"
              />
            </svg>
          </div>

          <button
            onClick={handleSearch}
            className="btn-soft px-4 py-2 text-sm"
          >
            Search
          </button>

          {user ? (
            <>
              <Profile />
              <Logout />
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className="btn-soft text-sm"
              >
                Log In
              </NavLink>
              <NavLink
                to="/register"
                className="btn-secondary text-sm"
              >
                Sign Up
              </NavLink>
            </>
          )}
        </div>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-xl border border-[#93c5fd]/20 p-2 text-[#dbe7fa] transition hover:bg-[#334155]/30 lg:hidden"
          aria-label="Toggle mobile navigation"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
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

      {isOpen && (
        <div className="mx-auto w-full max-w-7xl space-y-3 border-t border-[#93c5fd]/12 px-4 pb-4 pt-3 lg:hidden">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="premium-input py-2 text-sm"
              placeholder="Search city, address, type"
            />
            <button
              onClick={handleSearch}
              className="btn-soft text-sm"
            >
              Go
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            {user && (
              <NavLink
                to="/create-vacancy"
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                Create Vacancy
              </NavLink>
            )}

            {user && (
              <>
                <NavLink
                  to="/requests"
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  Received Requests
                </NavLink>
                <NavLink
                  to="/my-requests"
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  Sent Requests
                </NavLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            {user ? (
              <>
                <Profile />
                <Logout />
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="btn-soft text-sm"
                >
                  Log In
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="btn-secondary text-sm"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
