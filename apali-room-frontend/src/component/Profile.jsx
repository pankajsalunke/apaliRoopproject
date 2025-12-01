import React from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const navigate = useNavigate();
  const handleClik = () => {
    navigate("/profile")
  };
  return (
    <div
      onClick={handleClik}
      className="relative w-10 h-10 overflow-hidden bg-blue-300 rounded-full"
    >
      <svg
        className="absolute w-12 h-12 text-body-subtle -left-1"
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
          clipRule="evenodd"
        ></path>
      </svg>
    </div>
  );
};

export default Profile;
