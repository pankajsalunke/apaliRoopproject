// // ========================================================
// // requestsSlice.js
// // ========================================================

// import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
// import axios from "axios";

// const API = "http://localhost:8080/api/requests";

// // ========================================================
// // 1️⃣ FETCH OWNER REQUESTS
// // ========================================================
// export const fetchOwnerRequests = createAsyncThunk(
//   "requests/fetchOwnerRequests",
//   async (_, {getState, rejectWithValue}) => {
//     try {
//       const ownerId = getState().auth?.user.id;
//       const token = getState().auth?.token;
//       const headers = token ? {Authorization: `Bearer ${token}`} : {};

//       const res = await axios.get(`${API}/owner/${ownerId}`, {headers});
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data || "Failed to fetch owner requests"
//       );
//     }
//   }
// );

// // ========================================================
// // 2️⃣ FETCH SEEKER REQUESTS
// // ========================================================
// export const fetchSeekerRequests = createAsyncThunk(
//   "requests/fetchSeekerRequests",
//   async (_, {getState, rejectWithValue}) => {
//     try {
//       const token = getState().auth?.token;
//       const headers = token ? {Authorization: `Bearer ${token}`} : {};
//       const seekerId = getState().auth.user?.id;

//       const res = await axios.get(`${API}/seeker/${seekerId}`, {headers});
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data || "Failed to fetch seeker requests"
//       );
//     }
//   }
// );

// // ========================================================
// // 3️⃣ UPDATE REQUEST STATUS (ACCEPT / REJECT)
// // ========================================================
// export const updateRequestStatus = createAsyncThunk(
//   "requests/updateRequestStatus",
//   async ({requestId, status}, {getState, rejectWithValue}) => {
//     try {
//       const token = getState().auth?.token;
//       const headers = token ? {Authorization: `Bearer ${token}`} : {};

//       await axios.put(
//         `${API}/${requestId}/status?status=${status}`,
//         {},
//         {headers}
//       );

//       return {requestId, status};
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data || "Failed to update request status"
//       );
//     }
//   }
// );

// // ========================================================
// // 4️⃣ CANCEL REQUEST (Seeker)
// // ========================================================
// export const cancelRequest = createAsyncThunk(
//   "requests/cancelRequest",
//   async (requestId, {getState, rejectWithValue}) => {
//     try {
//       const token = getState().auth?.token;
//       const headers = token ? {Authorization: `Bearer ${token}`} : {};

//       await axios.put(
//         `${API}/${requestId}/status?status=CANCELLED`,
//         {},
//         {headers}
//       );

//       return requestId;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || "Failed to cancel request");
//     }
//   }
// );

// // ========================================================
// // 5️⃣ DELETE REQUEST (Seeker)
// // ========================================================
// export const deleteRequest = createAsyncThunk(
//   "requests/deleteRequest",
//   async (requestId, {getState, rejectWithValue}) => {
//     try {
//       const token = getState().auth?.token;
//       const headers = token ? {Authorization: `Bearer ${token}`} : {};

//       await axios.delete(`${API}/${requestId}`, {headers});

//       return requestId;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || "Failed to delete request");
//     }
//   }
// );

// // ========================================================
// // SLICE
// // ========================================================
// const requestsSlice = createSlice({
//   name: "requests",
//   initialState: {
//     ownerRequests: [],
//     seekerRequests: [],
//     loading: false,
//     error: null,
//   },

//   reducers: {},

//   extraReducers: (builder) => {
//     builder

//       // ============================
//       // OWNER REQUESTS
//       // ============================
//       .addCase(fetchOwnerRequests.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchOwnerRequests.fulfilled, (state, action) => {
//         state.loading = false;
//         state.ownerRequests = action.payload;
//       })
//       .addCase(fetchOwnerRequests.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // ============================
//       // SEEKER REQUESTS
//       // ============================
//       .addCase(fetchSeekerRequests.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchSeekerRequests.fulfilled, (state, action) => {
//         state.loading = false;
//         state.seekerRequests = action.payload;
//       })
//       .addCase(fetchSeekerRequests.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // ============================
//       // UPDATE STATUS (Owner Action)
//       // ============================
//       .addCase(updateRequestStatus.fulfilled, (state, action) => {
//         const {requestId, status} = action.payload;

//         const request = state.ownerRequests.find((r) => r.id === requestId);
//         if (request) {
//           request.status = status;
//         }
//       })

//       // ============================
//       // CANCEL REQUEST (Seeker)
//       // ============================
//       .addCase(cancelRequest.fulfilled, (state, action) => {
//         const id = action.payload;

//         state.seekerRequests = state.seekerRequests.map((req) =>
//           req.id === id ? {...req, status: "CANCELLED"} : req
//         );
//       })

//       // ============================
//       // DELETE REQUEST (Seeker)
//       // ============================
//       .addCase(deleteRequest.fulfilled, (state, action) => {
//         const id = action.payload;

//         state.seekerRequests = state.seekerRequests.filter(
//           (req) => req.id !== id
//         );
//       });
//   },
// });

// export default requestsSlice.reducer;

// ========================================================
// requestsSlice.js (BEST UPDATED VERSION)
// ========================================================

import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:8080/api/requests";

// Helper → Auto include JWT Header
const getHeaders = (state) => {
  const token = state.auth?.token;
  return token ? {Authorization: `Bearer ${token}`} : {};
};

// ========================================================
// 1️⃣ FETCH OWNER REQUESTS
// ========================================================
export const fetchOwnerRequests = createAsyncThunk(
  "requests/fetchOwnerRequests",
  async (_, {getState, rejectWithValue}) => {
    try {
      const ownerId = getState().auth?.user?.id;

      const res = await axios.get(`${API}/owner/${ownerId}`, {
        headers: getHeaders(getState()),
      });

      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || {message: "Failed to fetch owner requests"}
      );
    }
  }
);

// ========================================================
// 2️⃣ FETCH SEEKER REQUESTS
// ========================================================
export const fetchSeekerRequests = createAsyncThunk(
  "requests/fetchSeekerRequests",
  async (_, {getState, rejectWithValue}) => {
    try {
      const seekerId = getState().auth?.user?.id;

      const res = await axios.get(`${API}/seeker/${seekerId}`, {
        headers: getHeaders(getState()),
      });

      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || {message: "Failed to fetch seeker requests"}
      );
    }
  }
);

// ========================================================
// 3️⃣ UPDATE REQUEST STATUS (ACCEPT / REJECT BY OWNER)
// ========================================================
export const updateRequestStatus = createAsyncThunk(
  "requests/updateRequestStatus",
  async ({requestId, status}, {getState, rejectWithValue}) => {
    try {
      await axios.put(
        `${API}/${requestId}/status?status=${status}`,
        {},
        {headers: getHeaders(getState())}
      );

      return {requestId, status};
    } catch (err) {
      return rejectWithValue(
        err.response?.data || {message: "Failed to update request status"}
      );
    }
  }
);

// ========================================================
// 4️⃣ CANCEL REQUEST (Seeker Action)
// ========================================================
export const cancelRequest = createAsyncThunk(
  "requests/cancelRequest",
  async (requestId, {getState, rejectWithValue}) => {
    try {
      await axios.put(
        `${API}/${requestId}/status?status=CANCELLED`,
        {},
        {headers: getHeaders(getState())}
      );

      return requestId;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || {message: "Failed to cancel request"}
      );
    }
  }
);

// ========================================================
// 5️⃣ DELETE REQUEST (Seeker Action)
// ========================================================
export const deleteRequest = createAsyncThunk(
  "requests/deleteRequest",
  async (requestId, {getState, rejectWithValue}) => {
    try {
      await axios.delete(`${API}/${requestId}`, {
        headers: getHeaders(getState()),
      });

      return requestId;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || {message: "Failed to delete request"}
      );
    }
  }
);

// ========================================================
// SLICE
// ========================================================
const requestsSlice = createSlice({
  name: "requests",
  initialState: {
    ownerRequests: [],
    seekerRequests: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // ========================================================
      // FETCH OWNER REQUESTS
      // ========================================================
      .addCase(fetchOwnerRequests.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOwnerRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.ownerRequests = action.payload;
        state.error = null;
      })
      .addCase(fetchOwnerRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // {errorCode, message}
      })

      // ========================================================
      // FETCH SEEKER REQUESTS
      // ========================================================
      .addCase(fetchSeekerRequests.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSeekerRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.seekerRequests = action.payload;
        state.error = null;
      })
      .addCase(fetchSeekerRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ========================================================
      // UPDATE STATUS (OWNER ACCEPT/REJECT)
      // ========================================================
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        const {requestId, status} = action.payload;

        const req = state.ownerRequests.find((r) => r.id === requestId);
        if (req) req.status = status;
      })

      // ========================================================
      // CANCEL REQUEST (SEEKER)
      // ========================================================
      .addCase(cancelRequest.fulfilled, (state, action) => {
        const id = action.payload;

        state.seekerRequests = state.seekerRequests.map((req) =>
          req.id === id ? {...req, status: "CANCELLED"} : req
        );
      })

      // ========================================================
      // DELETE REQUEST (SEEKER)
      // ========================================================
      .addCase(deleteRequest.fulfilled, (state, action) => {
        const id = action.payload;

        state.seekerRequests = state.seekerRequests.filter(
          (req) => req.id !== id
        );
      });
  },
});

export default requestsSlice.reducer;
