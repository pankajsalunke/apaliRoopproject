import React from "react";

const values = [
  {
    title: "Trust First",
    text: "We prioritize verified listings and clear owner information so every inquiry starts with confidence.",
  },
  {
    title: "Design Matters",
    text: "Our interface is built to keep room discovery simple, elegant, and fast on both mobile and desktop.",
  },
  {
    title: "Outcome Driven",
    text: "From search to confirmation, every step is tuned to reduce friction and help you move faster.",
  },
];

const About = () => {
  return (
    <div className="page-wrap space-y-8">
      <section className="glass-panel p-7 md:p-10">
        <p className="eyebrow">
          About Apali Room
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
          Built for better rental decisions.
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">
          Apali Room is a modern rental marketplace that helps seekers discover
          rooms and connect directly with owners. We focus on clarity,
          reliability, and a smoother discovery experience for students,
          professionals, and families.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {values.map((item) => (
          <article
            key={item.title}
            className="premium-card p-6"
          >
            <h2 className="text-2xl font-bold text-white">{item.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-300">{item.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default About;
