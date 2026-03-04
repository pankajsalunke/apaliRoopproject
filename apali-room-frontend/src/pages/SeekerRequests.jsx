import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {
  fetchSeekerRequests,
  cancelRequest,
  deleteRequest,
} from "../features/requests/requestsSlice.js";
import {toast} from "react-hot-toast";

const statusClass = (status) => {
  if (status === "PENDING") return "status-pill status-pending";
  if (status === "APPROVED" || status === "ACCEPTED")
    return "status-pill status-approved";
  if (status === "CANCELLED") return "status-pill status-cancelled";
  return "status-pill status-rejected";
};

function SeekerRequests() {
  const dispatch = useDispatch();

  const {seekerRequests, loading, error} = useSelector(
    (state) => state.requests
  );

  useEffect(() => {
    dispatch(fetchSeekerRequests())
      .unwrap()
      .catch((err) => {
        toast.error(err.message || "Failed to load requests");
      });
  }, [dispatch]);

  if (loading) {
    return (
      <div className="page-wrap">
        <p className="glass-panel p-6 text-center text-slate-200">Loading...</p>
      </div>
    );
  }

  return (
    <div className="page-wrap space-y-5">
      <h1 className="section-heading">My Sent Requests</h1>

      {error && (
        <p className="glass-panel p-4 text-sm text-rose-300">
          {error.message || error}
        </p>
      )}

      {seekerRequests.length === 0 ? (
        <p className="glass-panel p-6 text-slate-300">No requests found.</p>
      ) : (
        <div className="space-y-4">
          {seekerRequests.map((req) => (
            <article
              key={req.id}
              className="premium-card p-5"
            >
              <h2 className="text-2xl font-bold text-white">{req.roomTitle}</h2>

              <div className="mt-3 space-y-1 text-sm text-slate-200">
                <p>
                  <strong>Owner ID:</strong> {req.ownerId}
                </p>
                <p>
                  <strong>Message:</strong> {req.message}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={statusClass(req.status)}>{req.status}</span>
                </p>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {new Date(req.createdAt).toLocaleString()}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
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
                  className={req.status === "PENDING" ? "btn-secondary text-sm" : "btn-soft text-sm"}
                >
                  Cancel Request
                </button>

                <button
                  onClick={() =>
                    dispatch(deleteRequest(req.id))
                      .unwrap()
                      .then(() => toast.success("Request deleted"))
                      .catch((err) =>
                        toast.error(err.message || "Failed to delete request")
                      )
                  }
                  className="btn-danger text-sm"
                >
                  Delete Request
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default SeekerRequests;
