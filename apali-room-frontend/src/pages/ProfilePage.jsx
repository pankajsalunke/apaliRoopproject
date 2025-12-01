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

  // Load owner rooms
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
      <div className="mt-10 text-center">
        Please{" "}
        <span
          className="text-blue-600 cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Login
        </span>{" "}
        to view your profile.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 p-5">
      {/* Profile Box */}
      <div className="bg-white shadow rounded p-6">
        <h2 className="text-2xl font-bold">My Profile</h2>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <p>
            <strong>Name:</strong> {user.name}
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

        <button
          className="mt-5 bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => navigate("/edit-profile")}
        >
          Edit Profile
        </button>
      </div>

      {/* My Rooms */}
      <h2 className="text-2xl font-bold mt-10 mb-4">My Posted Rooms</h2>

      {myRooms.length === 0 ? (
        <p>No rooms posted yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myRooms.map((room) => (
            <div
              key={room.roomId}
              className="bg-white p-4 shadow rounded"
            >
              <img
                src={room.images?.[0]?.fullImageUrl}
                alt={room.title}
                className="h-40 w-full object-cover rounded"
              />

              <h3 className="text-xl font-semibold mt-3">{room.title}</h3>
              <p className="text-gray-700">
                <strong>City:</strong> {room.city}
              </p>
              <p className="text-gray-700">
                <strong>Rent:</strong> ₹{room.rent}
              </p>

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => navigate(`/rooms/${room.roomId}`)}
                  className="bg-green-600 text-white px-3 py-2 rounded"
                >
                  View
                </button>

                <button
                  onClick={() => handleDeleteRoom(room.roomId)}
                  className="bg-red-600  text-white px-3 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-10">
        <button
          className="bg-purple-600 text-white px-5 py-3 rounded"
          onClick={() => navigate("/create-vacancy")}
        >
          + Add New Room
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;
