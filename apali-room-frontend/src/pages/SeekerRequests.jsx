import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSeekerRequests,
  cancelRequest,
  deleteRequest,
} from "../features/requests/requestsSlice.js";
import { toast } from "react-hot-toast";

function SeekerRequests() {
  const dispatch = useDispatch();

  const { seekerRequests, loading, error } = useSelector(
    (state) => state.requests
  );

  useEffect(() => {
    dispatch(fetchSeekerRequests())
      .unwrap()
      .catch((err) => {
        toast.error(err.message || "Failed to load requests");
      });
  }, [dispatch]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Sent Requests</h1>

      {error && (
        <p className="text-center text-red-600 mb-4">{error.message}</p>
      )}

      {seekerRequests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        <div className="space-y-4">
          {seekerRequests.map((req) => (
            <div
              key={req.id}
              className="p-5 bg-white border rounded-lg shadow-md"
            >
              <h2 className="text-xl font-semibold">{req.roomTitle}</h2>

              <p>
                <strong>Owner ID:</strong> {req.ownerId}
              </p>

              <p className="mt-2">
                <strong>Message:</strong> {req.message}
              </p>

              <p className="mt-2">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-white ${
                    req.status === "PENDING"
                      ? "bg-yellow-500"
                      : req.status === "ACCEPTED"
                      ? "bg-green-600"
                      : req.status === "CANCELLED"
                      ? "bg-gray-500"
                      : "bg-red-600"
                  }`}
                >
                  {req.status}
                </span>
              </p>

              <p className="text-sm mt-2 text-gray-500">
                {new Date(req.createdAt).toLocaleString()}
              </p>

              {/* ACTION BUTTONS */}
              <div className="mt-4 flex gap-3">
                {/* CANCEL button */}
                <button
                  disabled={req.status !== "PENDING"}
                  onClick={() =>
                    dispatch(cancelRequest(req.id))
                      .unwrap()
                      .then(() => toast.success("Request cancelled"))
                      .catch((err) =>
                        toast.error(err.message || "Failed to cancel request")
                      )
                  }
                  className={`px-4 py-2 rounded-lg text-white ${
                    req.status === "PENDING"
                      ? "bg-orange-600 hover:bg-orange-700"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  Cancel Request
                </button>

                {/* DELETE button */}
                <button
                  onClick={() =>
                    dispatch(deleteRequest(req.id))
                      .unwrap()
                      .then(() => toast.success("Request deleted"))
                      .catch((err) =>
                        toast.error(err.message || "Failed to delete request")
                      )
                  }
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete Request
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SeekerRequests;
