import React from "react";

const services = [
  {
    title: "Smart Room Discovery",
    detail:
      "Search by city, locality, room type, and occupancy preferences with quick filters.",
  },
  {
    title: "Owner Dashboard",
    detail:
      "Post listings, manage room details, track interest requests, and update availability in one place.",
  },
  {
    title: "Interest Request Workflow",
    detail:
      "Send tailored requests to owners and track status updates from pending to accepted.",
  },
  {
    title: "Profile & Listing Management",
    detail:
      "Maintain your details, view posted rooms, and manage visibility for active listings.",
  },
];

const Services = () => {
  return (
    <div className="page-wrap space-y-8">
      <section className="glass-panel p-7 md:p-10">
        <p className="eyebrow">
          Services
        </p>
        <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
          Everything needed to rent smarter.
        </h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">
          Apali Room blends high-quality search, owner tooling, and request
          management into one streamlined experience.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="premium-card p-6"
          >
            <h2 className="text-2xl font-bold text-white">{service.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              {service.detail}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Services;
