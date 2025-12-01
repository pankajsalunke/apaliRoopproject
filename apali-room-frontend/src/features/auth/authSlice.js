// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";

// const API_URL = "http://localhost:8080/api/auth";

// // REGISTER USER
// export const registerUser = createAsyncThunk(
//   "auth/registerUser",
//   async (formData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(`${API_URL}/register`, formData);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data || "Registration failed");
//     }
//   }
// );

// const authSlice = createSlice({
//   name: "auth",
//   initialState: {
//     user: null,
//     token: null,
//     loading: false,
//     error: null,
//     registerSuccess: false,
//   },

//   reducers: {
//     logout(state) {
//       state.user = null;
//       state.token = null;
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//     },

//     // ✅ FIX — add restoreUser back
//     restoreUser(state, action) {
//       state.user = action.payload.user;
//       state.token = action.payload.token;

//       if (state.token) {
//         localStorage.setItem("token", state.token);
//       }
//       if (state.user) {
//         localStorage.setItem("user", JSON.stringify(state.user));
//       }
//     },
//   },

//   extraReducers: (builder) => {
//     builder
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.registerSuccess = false;
//       })
//       .addCase(registerUser.fulfilled, (state) => {
//         state.loading = false;
//         state.registerSuccess = true;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { logout, restoreUser } = authSlice.actions;
// export default authSlice.reducer;

// src/features/auth/authSlice.js
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

// ---- LOGIN USER ----
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (formData, {rejectWithValue}) => {
    try {
      const response = await axios.post(`${API_URL}/login`, formData);
      return response.data; // { user: {...}, token: "...." }
    } catch (error) {
      return rejectWithValue(error.response?.data || "Login failed");
    }
  }
);

// ---- REGISTER USER ----
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, {rejectWithValue}) => {
    try {
      const response = await axios.post(`${API_URL}/register`, formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Registration failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("user")) || null,
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
    registerSuccess: false,
  },

  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },

    restoreUser(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;

      if (state.user) localStorage.setItem("user", JSON.stringify(state.user));
      if (state.token) localStorage.setItem("token", state.token);
    },
  },

  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.registerSuccess = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.registerSuccess = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;
        state.token = action.payload.token;

        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {logout, restoreUser} = authSlice.actions;
export default authSlice.reducer;
