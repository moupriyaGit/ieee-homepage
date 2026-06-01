import React from "react";

function Card({ event }) {
  return (
    <div className="w-80 h-96 bg-amber-100 text-red-600 rounded-2xl shadow-lg shrink-0 overflow-hidden">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h2 className="text-2xl font-bold">
          {event.title}
        </h2>

        <p className="mt-2">
          {event.tagline}
        </p>
      </div>
    </div>
  );
}

export default Card;