import React from "react";
import {Link} from "react-router-dom";
import {useSelector} from "react-redux";
import heroImage from "../assets/images/room2.jpg";

const highlights = [
  {
    title: "Verified Listings",
    text: "Curated inventory with owner checks and clear room policies.",
  },
  {
    title: "Fast Match Flow",
    text: "Send requests in seconds and track responses from one dashboard.",
  },
  {
    title: "Flexible Choices",
    text: "PG, private rooms, shared apartments, hostel, and family units.",
  },
];

const Home = () => {
  const {user} = useSelector((state) => state.auth);

  return (
    <div className="page-wrap space-y-16">
      <section className="glass-panel relative overflow-hidden p-6 md:p-9">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#0d9488]/24 blur-3xl" />
        <div className="absolute -bottom-16 -left-14 h-56 w-56 rounded-full bg-[#60a5fa]/22 blur-3xl" />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="eyebrow">
              Premium Rental Platform
            </p>

            <h1 className="display-title max-w-2xl text-5xl leading-[1.03] text-[#f8fbff] md:text-6xl lg:text-[4.3rem]">
              Find a room that feels designed for your life.
            </h1>

            <p className="text-theme-soft max-w-xl text-base leading-relaxed md:text-lg">
              Apali Room helps you discover better living spaces with trusted
              listings, transparent details, and smooth owner conversations.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/rooms"
                className="btn-primary"
              >
                Explore Rooms
              </Link>
              {!user && (
                <>
                  <Link
                    to="/login"
                    className="btn-soft"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="btn-secondary"
                  >
                    Create Account
                  </Link>
                </>
              )}
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-3 pt-1">
              <div className="premium-card p-3 text-center">
                <p className="text-xl font-extrabold text-white">1k+</p>
                <p className="text-theme-muted text-xs">Active prospects</p>
              </div>
              <div className="premium-card p-3 text-center">
                <p className="text-xl font-extrabold text-white">24h</p>
                <p className="text-theme-muted text-xs">Average response</p>
              </div>
              <div className="premium-card p-3 text-center">
                <p className="text-xl font-extrabold text-white">95%</p>
                <p className="text-theme-muted text-xs">Verified owners</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src={heroImage}
              alt="Elegant room interior"
              className="h-[450px] w-full rounded-2xl object-cover shadow-2xl"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0b1220]/34 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="section-heading">Why people choose Apali Room</h2>
        <p className="section-subtitle">
          Everything is tuned to reduce decision stress: cleaner room data,
          faster communication, and a modern interface that works well on every
          screen size.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="premium-card p-5"
              style={{animationDelay: `${index * 90}ms`}}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#bfdbfe]">
                Feature {index + 1}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">{item.title}</h3>
              <p className="text-theme-soft mt-3 leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
