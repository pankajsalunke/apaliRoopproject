import React from "react";
import {useDispatch} from "react-redux";
import {logout} from "../features/auth/authSlice";
import {useNavigate} from "react-router-dom";

const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <button
      className="bg-red-500 px-4 py-2 rounded-xl hover:bg-red-600 transition"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
};

export default Logout;
