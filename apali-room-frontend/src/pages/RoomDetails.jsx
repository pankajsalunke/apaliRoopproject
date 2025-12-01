import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {useSelector, useDispatch} from "react-redux";
import {fetchSingleRoom, clearSingleRoom} from "../features/rooms/roomsSlice";
import InterestFormModal from "../component/InterestFormModal";

function RoomDetails() {
  const {id} = useParams();
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false);
  const {
    singleRoom: room,
    loading,
    error,
  } = useSelector((state) => state.rooms);
  const {user} = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchSingleRoom(id));
    return () => dispatch(clearSingleRoom());
  }, [id, dispatch]);

  if (loading || !room) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 mt-6">
      <div className="bg-white shadow-lg rounded-lg flex flex-col md:flex-row gap-6 p-6">
        {/* ---------- Left Side (Images) ---------- */}
        <div className="md:w-1/2 w-full">
          {room.images?.length > 0 ? (
            <div className="space-y-3">
              {room.images.map((img, index) => (
                <img
                  key={index}
                  src={img.fullImageUrl}
                  alt="Room"
                  className="w-full h-64 object-cover rounded border"
                />
              ))}
            </div>
          ) : (
            <p>No images available</p>
          )}
        </div>

        {/* ---------- Right Side (Details) ---------- */}
        <div className="md:w-1/2 w-full space-y-4">
          <h1 className="text-3xl font-bold">{room.title}</h1>
          <p className="text-gray-500 text-sm">
            📍 {room.address}, {room.city}, {room.state} - {room.pincode}
          </p>

          <p className="text-gray-700">{room.description}</p>

          <p className="text-lg font-bold text-green-700">
            ₹ {room.rent} / month
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <p>
              <strong>Room Type:</strong> {room.roomType}
            </p>
            <p>
              <strong>Preferred Gender:</strong> {room.preferredGender}
            </p>
            <p>
              <strong>Total Capacity:</strong> {room.totalCapacity}
            </p>
            <p>
              <strong>Available Slots:</strong> {room.availableSlots}
            </p>
            <p>
              <strong>Furnished:</strong> {room.furnished ? "Yes" : "No"}
            </p>
            <p>
              <strong>Couple Friendly:</strong>{" "}
              {room.coupleFriendly ? "Yes" : "No"}
            </p>
          </div>

          <div className="border-t pt-3 text-sm">
            <p className="font-semibold">Owner Details</p>
            <p>👤 {room.owner.fullName}</p>
            <p>📞 {room.owner.phone}</p>
            <p>✉ {room.owner.email}</p>
          </div>

          {user ? (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full"
            >
              Send Interest Request
            </button>
          ) : (
            <p className="text-red-600 mt-4 text-center">
              Login to send interest request.
            </p>
          )}
        </div>
      </div>

      {/* ---------- Popup Form ---------- */}
      {showForm && (
        <InterestFormModal
          roomId={room.roomId}
          ownerId={room.owner.userId}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default RoomDetails;
