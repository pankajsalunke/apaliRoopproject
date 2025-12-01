import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/images/room2.jpg";
import { useSelector } from "react-redux";

const Home = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="relative min-h-screen m-0">
      <div
        className="w-full h-screen bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 p-8 rounded-2xl text-center text-white max-w-3xl mx-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
             Find Your Perfect Room
          </h1>

          <p className="text-lg md:text-xl mb-8 text-gray-100 leading-relaxed">
            Browse premium rooms, flats and PGs available in your city.
          </p>

          {/* SHOW BUTTONS ONLY IF USER IS NOT LOGGED IN */}
          {!user && (
            <div className="flex justify-center gap-6 mt-6">
              <Link
                to="/login"
                className="px-6 py-3 bg-white text-black font-semibold rounded-lg shadow hover:bg-gray-200 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      <section className="py-16 h-screen  dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mt-12 mb-12 text-white">
            Why Choose Apali Room?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-linear-to-br from-blue-50 to-blue-100 p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Search</h3>
              <p className="text-gray-600">
                Find your perfect room with advanced filters and recommendations.
              </p>
            </div>

            <div className="bg-linear-to-br from-green-50 to-green-100 p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Safe & Secure</h3>
              <p className="text-gray-600">
                All listings are verified for a safe renting experience.
              </p>
            </div>

            <div className="bg-linear-to-br from-purple-50 to-purple-100 p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Quick Process</h3>
              <p className="text-gray-600">
                Smooth and fast rental process from search to move-in.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
