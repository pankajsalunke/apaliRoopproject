import React from "react";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const {user} = useSelector((state) => state.auth);

  const name = user?.name || user?.fullName || "User";
  const initial = name.charAt(0).toUpperCase();

  return (
    <button
      onClick={() => navigate("/profile")}
      className="grid h-10 w-10 place-items-center rounded-xl border border-[#93c5fd]/35 bg-[#334155]/28 text-sm font-extrabold text-[#dbeafe] transition hover:bg-[#334155]/44"
      title="My Profile"
    >
      {initial}
    </button>
  );
};

export default Profile;
