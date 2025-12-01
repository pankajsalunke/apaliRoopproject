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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-md w-full max-w-sm">
        <h2 className="text-lg font-semibold mb-3">Send Request</h2>

        <textarea
          className="w-full border p-2 rounded"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="flex justify-end mt-4 gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSend}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterestFormModal;
