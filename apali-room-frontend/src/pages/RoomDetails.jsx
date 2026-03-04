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

  if (loading || !room) {
    return (
      <div className="page-wrap">
        <p className="glass-panel p-6 text-center text-slate-200">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrap">
        <p className="glass-panel p-6 text-center font-semibold text-rose-300">
          {error.message || error}
        </p>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <div className="glass-panel grid gap-7 p-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-3">
          {room.images?.length > 0 ? (
            room.images.map((img, index) => (
              <img
                key={index}
                src={img.fullImageUrl}
                alt="Room"
                className="h-64 w-full rounded-xl object-cover"
              />
            ))
          ) : (
            <div className="premium-card grid h-64 place-items-center text-slate-300">
              No images available
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold text-white">{room.title}</h1>
          <p className="text-sm text-slate-300">
            {room.address}, {room.city}, {room.state} - {room.pincode}
          </p>
          <p className="leading-relaxed text-slate-200">{room.description}</p>

          <p className="text-3xl font-extrabold text-[#93c5fd]">
            ₹ {room.rent}
            <span className="ml-1 text-sm font-medium text-slate-400">/month</span>
          </p>

          <div className="grid gap-2 rounded-xl border border-white/10 bg-slate-900/35 p-4 text-sm text-slate-200 sm:grid-cols-2">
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

          <div className="rounded-xl border border-white/10 bg-slate-900/30 p-4 text-sm text-slate-200">
            <p className="mb-1 font-bold text-white">Owner Details</p>
            <p>👤 {room.owner.fullName}</p>
            <p>📞 {room.owner.phone}</p>
            <p>✉ {room.owner.email}</p>
          </div>

          {user ? (
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary w-full py-3"
            >
              Send Interest Request
            </button>
          ) : (
            <p className="rounded-lg border border-rose-300/35 bg-rose-500/15 p-3 text-center text-sm text-rose-200">
              Log in to send an interest request.
            </p>
          )}
        </div>
      </div>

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
