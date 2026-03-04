import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {
  fetchOwnerRequests,
  updateRequestStatus,
} from "../features/requests/requestsSlice";

const statusClass = (status) => {
  if (status === "PENDING") return "status-pill status-pending";
  if (status === "APPROVED" || status === "ACCEPTED")
    return "status-pill status-approved";
  return "status-pill status-rejected";
};

function HandleRequests() {
  const dispatch = useDispatch();

  const {ownerRequests, loading, error} = useSelector(
    (state) => state.requests
  );

  useEffect(() => {
    dispatch(fetchOwnerRequests());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="page-wrap">
        <p className="glass-panel p-6 text-center text-slate-200">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrap">
        <p className="glass-panel p-6 text-center text-rose-300">
          {error.message || error}
        </p>
      </div>
    );
  }

  return (
    <div className="page-wrap space-y-5">
      <h1 className="section-heading">Incoming Room Requests</h1>

      {ownerRequests.length === 0 ? (
        <p className="glass-panel p-6 text-slate-300">No requests found.</p>
      ) : (
        <div className="space-y-4">
          {ownerRequests.map((req) => (
            <article
              key={req.id}
              className="premium-card p-5"
            >
              <h2 className="text-2xl font-bold text-white">{req.roomTitle}</h2>

              <div className="mt-3 space-y-1 text-sm text-slate-200">
                <p>
                  <strong>Seeker:</strong> {req.seekerName}
                </p>
                <p>
                  <strong>Email:</strong> {req.seekerEmail}
                </p>
                <p>
                  <strong>Phone:</strong> {req.seekerPhone}
                </p>
              </div>

              <p className="mt-3 text-slate-300">
                <strong>Message:</strong> {req.message}
              </p>

              <p className="mt-3 text-sm text-slate-300">
                <strong>Status:</strong>{" "}
                <span className={statusClass(req.status)}>{req.status}</span>
              </p>

              <p className="mt-2 text-xs text-slate-400">
                {new Date(req.createdAt).toLocaleString()}
              </p>

              {req.status === "PENDING" && (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() =>
                      dispatch(
                        updateRequestStatus({
                          requestId: req.id,
                          status: "ACCEPTED",
                        })
                      )
                    }
                    className="btn-primary text-sm"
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
                    className="btn-danger text-sm"
                  >
                    Reject
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default HandleRequests;
