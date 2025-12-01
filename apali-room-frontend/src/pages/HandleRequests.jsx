// ========================================================
// HandleRequests.jsx (OWNER VIEW)
// ========================================================

import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {
  fetchOwnerRequests,
  updateRequestStatus,
} from "../features/requests/requestsSlice";
import {Link} from "react-router-dom";

function HandleRequests() {
  const dispatch = useDispatch();

  const {ownerRequests, loading, error} = useSelector(
    (state) => state.requests
  );

  useEffect(() => {
    dispatch(fetchOwnerRequests());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Incoming Room Requests</h1>

      {ownerRequests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        <div className="space-y-4">
          {ownerRequests.map((req) => (
            <div
              key={req.id}
              className="p-5 bg-white border rounded-lg shadow-md"
            >
              <h2 className="text-xl font-semibold">{req.roomTitle}</h2>

              <p>
                <strong>Seeker:</strong> {req.seekerName}
              </p>
              <p>
                <strong>Email:</strong> {req.seekerEmail}
              </p>
              <p>
                <strong>Phone:</strong> {req.seekerPhone}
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
                      : req.status === "APPROVED"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {req.status}
                </span>
              </p>

              <p className="text-sm mt-2 text-gray-500">
                {new Date(req.createdAt).toLocaleString()}
              </p>

              {req.status === "PENDING" && (
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() =>
                      dispatch(
                        updateRequestStatus({
                          requestId: req.id,
                          status: "ACCEPTED",
                        })
                      )
                    }
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      dispatch(
                        updateRequestStatus({
                          requestId: req.id,
                          status: "REJECTED",
                        })
                      )
                    }
                    className="px-4 py-2 bg-red-600 text-white rounded"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HandleRequests;
