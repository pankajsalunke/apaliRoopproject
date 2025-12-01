import {configureStore} from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import roomsReducer from "../features/rooms/roomsSlice";
import requestsReducer from "../features/requests/requestsSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    rooms: roomsReducer,
    requests: requestsReducer,
  },
  // devTools enabled by default in dev
});
