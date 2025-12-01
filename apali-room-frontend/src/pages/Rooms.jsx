import React, {useEffect, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";

import {
  fetchRooms,
  searchRoomsByAddress,
  searchRoomsByCity,
  searchRoomsByType,
} from "../features/rooms/roomsSlice";

const Rooms = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const {items: rooms, loading, error} = useSelector((state) => state.rooms);

  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search");

  const ROOM_TYPES = ["boys", "girls", "pg", "hostel", "flat", "family"];

  // Filters + Pagination
  const [sortOption, setSortOption] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    if (searchQuery) {
      const text = searchQuery.toLowerCase();

      if (ROOM_TYPES.includes(text)) {
        dispatch(searchRoomsByType(text));
      } else if (text.length > 3) {
        dispatch(searchRoomsByAddress(text));
      } else {
        dispatch(searchRoomsByCity(text));
      }
    } else {
      dispatch(fetchRooms());
    }
  }, [dispatch, searchQuery]);

  // ⭐ Sorting Logic
  const sortedRooms = [...rooms].sort((a, b) => {
    if (sortOption === "rent_low") return a.rent - b.rent;
    if (sortOption === "rent_high") return b.rent - a.rent;
    if (sortOption === "newest")
      return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortOption === "oldest")
      return new Date(a.createdAt) - new Date(b.createdAt);
    return 0;
  });

  // ⭐ Pagination
  const totalPages = Math.ceil(sortedRooms.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedRooms = sortedRooms.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Loader UI
  if (loading) {
    return (
      <div className="flex justify-center items-center h-40 text-xl font-semibold text-gray-700">
        Loading rooms...
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="text-center text-red-500 font-bold py-10 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Page Title */}
      <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
        {searchQuery
          ? `Search Results for "${searchQuery}"`
          : "Available Rooms"}
      </h1>

      {/* ⭐ FILTER BAR – SORT + ROOM TYPE */}
      <div className="flex flex-wrap gap-6 items-center bg-white p-5 mb-8 shadow-lg rounded-2xl border border-gray-100">
        {/* Sort */}
        <div>
          <label className="text-gray-600 text-sm block mb-1 font-semibold">
            Sort Rooms
          </label>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm hover:border-gray-400 transition"
          >
            <option value="">Default</option>
            <option value="rent_low">Rent: Low → High</option>
            <option value="rent_high">Rent: High → Low</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* ⭐ Room Type Filter */}
        <div>
          <label className="text-gray-600 text-sm block mb-1 font-semibold">
            Room Type / Gender
          </label>
          <select
            onChange={(e) => {
              const type = e.target.value;
              if (type === "") dispatch(fetchRooms());
              else dispatch(searchRoomsByType(type));
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm hover:border-gray-400 transition"
          >
            <option value="">All</option>
            <option value="boys">Boys</option>
            <option value="girls">Girls</option>
            <option value="pg">PG</option>
            <option value="hostel">Hostel</option>
            <option value="flat">Flat</option>
            <option value="family">Family</option>
          </select>
        </div>

        {/* Count */}
        <p className="ml-auto text-sm text-gray-600 font-medium">
          Showing <strong>{paginatedRooms.length}</strong> of{" "}
          <strong>{rooms.length}</strong> rooms
        </p>
      </div>

      {/* If No Rooms */}
      {rooms.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No rooms found.
        </p>
      ) : (
        <>
          {/* ⭐ Rooms Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedRooms.map((room) => (
              <div
                key={room.roomId}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl border transition-all p-5 duration-300"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {room.title}
                </h2>

                {/* Tags */}
                <div className="flex gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                    {room.city}
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-semibold">
                    {room.roomType}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-3">📍 {room.address}</p>

                <p className="text-xl font-bold text-green-600 mb-2">
                  ₹{room.rent}
                </p>

                <p className="text-sm text-gray-700 mb-4">
                  <strong>Availability:</strong>{" "}
                  <span className="text-black font-semibold">
                    {room.availableSlots}/{room.totalCapacity}
                  </span>
                </p>

                <Link
                  to={`/rooms/${room.roomId}`}
                  className="block w-full mt-4 bg-blue-600 text-white py-2.5 text-center rounded-xl font-semibold hover:bg-blue-700 transition-all"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>

          {/* ⭐ Pagination */}
          <div className="flex justify-center items-center mt-10 gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToPage(idx + 1)}
                className={`px-4 py-2 rounded-lg ${
                  currentPage === idx + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Rooms;
