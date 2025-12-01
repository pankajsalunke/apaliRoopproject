import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

const BASE = "http://localhost:8080/api";

// ======================================================
// FETCH ALL ROOMS
// ======================================================
export const fetchRooms = createAsyncThunk(
  "rooms/fetchRooms",
  async (_, {rejectWithValue}) => {
    try {
      const res = await axios.get(`${BASE}/rooms`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to fetch rooms");
    }
  }
);

// ======================================================
// FETCH ROOMS BY OWNER
// ======================================================
export const fetchRoomsByOwner = createAsyncThunk(
  "rooms/fetchRoomsByOwner",
  async (ownerId, {rejectWithValue}) => {
    try {
      const res = await axios.get(`${BASE}/rooms/owner/${ownerId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || "Failed to load owner rooms"
      );
    }
  }
);

// ======================================================
// FETCH SINGLE ROOM BY ID
// ======================================================
export const fetchSingleRoom = createAsyncThunk(
  "rooms/fetchSingleRoom",
  async (id, {rejectWithValue}) => {
    try {
      const res = await axios.get(`${BASE}/rooms/${id}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to fetch room");
    }
  }
);

// ======================================================
// SEND INTEREST REQUEST (WITH POPUP MESSAGE SUPPORT)
// ======================================================
export const sendInterest = createAsyncThunk(
  "rooms/sendInterest",
  async ({roomId, ownerId, message}, {getState, rejectWithValue}) => {
    try {
      const token = getState().auth?.token;
      const user = getState().auth?.user;

      if (!user) return rejectWithValue("User not logged in");

      const payload = {
        roomId: Number(roomId),
        seekerId: Number(user.id),
        ownerId: Number(ownerId),
        message: message || "I am interested in this room.",
      };

      const headers = token ? {Authorization: `Bearer ${token}`} : {};

      const res = await axios.post(`${BASE}/requests`, payload, {headers});

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to send interest");
    }
  }
);

// ======================================================
// SEARCH ROOMS BY CITY
// ======================================================
export const searchRoomsByCity = createAsyncThunk(
  "rooms/searchByCity",
  async (city, {rejectWithValue}) => {
    try {
      const res = await axios.get(`${BASE}/rooms/city/${city}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to search rooms");
    }
  }
);

// ======================================================
// SEARCH ROOMS BY TYPE
// ======================================================
export const searchRoomsByType = createAsyncThunk(
  "rooms/searchByType",
  async (type, {rejectWithValue}) => {
    try {
      const res = await axios.get(`${BASE}/rooms/type/${type}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to search rooms");
    }
  }
);

// ======================================================
// SEARCH ROOMS BY ADDRESS
// ======================================================

export const searchRoomsByAddress = createAsyncThunk(
  "rooms/searchByAddress",
  async (address, {rejectWithValue}) => {
    try {
      const res = await axios.get(`${BASE}/rooms/address/${address}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to search rooms");
    }
  }
);

// ======================================================
// CREATE ROOM WITH IMAGES
// ======================================================
export const createRoomWithImages = createAsyncThunk(
  "rooms/createRoomWithImages",
  async ({roomData, files}) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const ownerId = user?.id;

    const formData = new FormData();
    formData.append(
      "room",
      new Blob([JSON.stringify(roomData)], {type: "application/json"})
    );

    for (let f of files) {
      formData.append("files", f);
    }

    const res = await axios.post(
      `${BASE}/rooms/add-with-images/${ownerId}`,
      formData,
      {headers: {"Content-Type": "multipart/form-data"}}
    );

    return res.data;
  }
);

// ======================================================
// SLICE
// ======================================================
const roomsSlice = createSlice({
  name: "rooms",
  initialState: {
    items: [],
    singleRoom: null,
    loading: false,
    sendingRequest: false,
    error: null,
  },

  reducers: {
    clearSingleRoom(state) {
      state.singleRoom = null;
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // ------------------------
      // FETCH ROOMS
      // ------------------------
      .addCase(fetchRooms.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ------------------------
      // FETCH SINGLE ROOM
      // ------------------------
      .addCase(fetchSingleRoom.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSingleRoom.fulfilled, (state, action) => {
        state.loading = false;
        state.singleRoom = action.payload;
      })
      .addCase(fetchSingleRoom.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ------------------------
      // SEND INTEREST REQUEST
      // ------------------------
      .addCase(sendInterest.pending, (state) => {
        state.sendingRequest = true;
      })
      .addCase(sendInterest.fulfilled, (state) => {
        state.sendingRequest = false;
      })
      .addCase(sendInterest.rejected, (state, action) => {
        state.sendingRequest = false;
        state.error = action.payload;
      })

      // ------------------------
      // SEARCH BY CITY
      // ------------------------
      .addCase(searchRoomsByCity.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      // ------------------------
      // SEARCH BY TYPE
      // ------------------------
      .addCase(searchRoomsByType.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(fetchRoomsByOwner.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(searchRoomsByAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      });
  },
});

export const {clearSingleRoom, clearError} = roomsSlice.actions;

export default roomsSlice.reducer;
