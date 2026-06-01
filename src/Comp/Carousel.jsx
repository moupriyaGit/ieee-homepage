import React from "react";
import Card from "./Card";

function Carousel({ events }) {
  return (
    <div className="flex gap-4 overflow-x-auto p-4 mt-6">
      {events.map((event) => (
        <Card key={event.id} event={event} />
      ))}
    </div>
  );
}

export default Carousel;