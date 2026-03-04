import React, {useEffect} from "react";
import {useSelector, useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";

import {fetchRoomsByOwner} from "../features/rooms/roomsSlice";

import axios from "axios";

function ProfilePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {user} = useSelector((state) => state.auth);
  const {items: myRooms} = useSelector((state) => state.rooms);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchRoomsByOwner(user.id));
    }
  }, [user, dispatch]);

  const handleDeleteRoom = async (roomId) => {
    if (!window.confirm("Delete this room?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/rooms/${roomId}`);
      dispatch(fetchRoomsByOwner(user.id));
    } catch {
      alert("Error deleting room");
    }
  };

  if (!user) {
    return (
      <div className="page-wrap">
        <p className="glass-panel p-6 text-center text-slate-200">
          Please{" "}
          <span
            className="cursor-pointer font-bold text-[#bfdbfe]"
            onClick={() => navigate("/login")}
          >
            log in
          </span>{" "}
          to view your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="page-wrap space-y-8">
      <section className="glass-panel p-6 md:p-8">
        <h2 className="text-3xl font-extrabold text-white">My Profile</h2>
        <div className="mt-5 grid gap-3 text-slate-200 md:grid-cols-2">
          <p>
            <strong>Name:</strong> {user.name || user.fullName}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-heading mb-0">My Posted Rooms</h2>
          <button
            className="btn-secondary"
            onClick={() => navigate("/create-vacancy")}
          >
            + Add New Room
          </button>
        </div>

        {myRooms.length === 0 ? (
          <p className="glass-panel p-6 text-slate-300">No rooms posted yet.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {myRooms.map((room) => (
              <article
                key={room.roomId}
                className="premium-card overflow-hidden"
              >
                <img
                  src={
                    room.images?.[0]?.fullImageUrl ||
                    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
                  }
                  alt={room.title}
                  className="h-44 w-full object-cover"
                />

                <div className="space-y-2 p-4">
                  <h3 className="text-2xl font-bold text-white">{room.title}</h3>
                  <p className="text-sm text-slate-300">City: {room.city}</p>
                  <p className="text-sm text-slate-300">Rent: ₹{room.rent}</p>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => navigate(`/rooms/${room.roomId}`)}
                      className="btn-primary text-sm"
                    >
                      View
                    </button>

                    <button
                      onClick={() => handleDeleteRoom(room.roomId)}
                      className="btn-danger text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
