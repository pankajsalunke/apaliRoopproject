import React, {useEffect, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";

import {
  fetchRooms,
  searchRoomsByAddress,
  searchRoomsByCity,
  searchRoomsByType,
} from "../features/rooms/roomsSlice";

const ROOM_TYPES = ["boys", "girls", "pg", "hostel", "flat", "family"];

const Rooms = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const {items: rooms, loading, error} = useSelector((state) => state.rooms);

  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search");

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

  const sortedRooms = [...rooms].sort((a, b) => {
    if (sortOption === "rent_low") return a.rent - b.rent;
    if (sortOption === "rent_high") return b.rent - a.rent;
    if (sortOption === "newest")
      return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortOption === "oldest")
      return new Date(a.createdAt) - new Date(b.createdAt);
    return 0;
  });

  const totalPages = Math.ceil(sortedRooms.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedRooms = sortedRooms.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="page-wrap">
        <p className="glass-panel mx-auto max-w-xl p-6 text-center text-lg font-semibold text-slate-200">
          Loading rooms...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrap">
        <p className="glass-panel mx-auto max-w-xl p-6 text-center font-bold text-rose-300">
          {error.message || error}
        </p>
      </div>
    );
  }

  return (
    <div className="page-wrap space-y-7">
      <div>
        <h1 className="section-heading">
          {searchQuery ? `Results for "${searchQuery}"` : "Available Rooms"}
        </h1>
        <p className="section-subtitle">
          Compare verified listings by rent, type, and availability.
        </p>
      </div>

      <section className="glass-panel flex flex-wrap items-end gap-4 p-4 md:p-5">
        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-300">
            Sort
          </label>
          <select
            value={sortOption}
            onChange={(e) => {
              setSortOption(e.target.value);
              setCurrentPage(1);
            }}
            className="premium-select min-w-44"
          >
            <option value="">Default</option>
            <option value="rent_low">Rent: Low to High</option>
            <option value="rent_high">Rent: High to Low</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-300">
            Room Type
          </label>
          <select
            onChange={(e) => {
              const type = e.target.value;
              if (type === "") dispatch(fetchRooms());
              else dispatch(searchRoomsByType(type));
              setCurrentPage(1);
            }}
            className="premium-select min-w-44"
            defaultValue=""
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

        <p className="ml-auto text-sm font-semibold text-slate-300">
          Showing {paginatedRooms.length} of {rooms.length} rooms
        </p>
      </section>

      {rooms.length === 0 ? (
        <p className="glass-panel p-6 text-center text-slate-300">
          No rooms found.
        </p>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedRooms.map((room) => (
              <article
                key={room.roomId}
                className="premium-card overflow-hidden"
              >
                <img
                  src={
                    room.images?.[0]?.fullImageUrl ||
                    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
                  }
                  alt={room.title}
                  className="h-48 w-full object-cover"
                />

                <div className="space-y-3 p-5">
                  <h2 className="text-2xl font-bold text-white">{room.title}</h2>

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#14b8a6]/24 px-2.5 py-1 text-xs font-semibold text-[#ccfbf1]">
                      {room.city}
                    </span>
                    <span className="rounded-full bg-[#60a5fa]/22 px-2.5 py-1 text-xs font-semibold text-[#dbeafe]">
                      {room.roomType}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300">{room.address}</p>

                  <p className="text-2xl font-extrabold text-[#93c5fd]">
                    ₹{room.rent}
                    <span className="ml-1 text-xs font-medium text-slate-400">
                      /month
                    </span>
                  </p>

                  <p className="text-sm text-slate-300">
                    Availability:{" "}
                    <span className="font-bold text-white">
                      {room.availableSlots}/{room.totalCapacity}
                    </span>
                  </p>

                  <Link
                    to={`/rooms/${room.roomId}`}
                    className="btn-primary block text-center"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="btn-soft text-sm"
            >
              Previous
            </button>

            {Array.from({length: totalPages}).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToPage(idx + 1)}
                className={
                  currentPage === idx + 1 ? "btn-primary text-sm" : "btn-soft text-sm"
                }
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="btn-soft text-sm"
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
