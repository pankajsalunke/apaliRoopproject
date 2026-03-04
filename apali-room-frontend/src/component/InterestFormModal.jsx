import React, {useState} from "react";
import {useDispatch} from "react-redux";
import {sendInterest} from "../features/rooms/roomsSlice";
import {useNavigate} from "react-router-dom";

const InterestFormModal = ({roomId, ownerId, onClose}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [message, setMessage] = useState("I am interested in this room.");

  const handleSend = () => {
    dispatch(sendInterest({roomId, ownerId, message}))
      .unwrap()
      .then(() => alert("Interest request sent!"))
      .catch((err) => {
        alert("Failed: " + err);
        navigate("/rooms");
      });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-white">Send Request</h2>
        <p className="mt-1 text-sm text-slate-400">
          Introduce yourself and share your move-in details.
        </p>

        <textarea
          className="premium-textarea mt-4"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="btn-soft text-sm"
          >
            Cancel
          </button>

          <button
            onClick={handleSend}
            className="btn-primary text-sm"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterestFormModal;
