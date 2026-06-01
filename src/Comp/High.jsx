import React from "react";

function High() {
  const features = [
    {
      title: "Innovation",
      color: "text-amber-600",
      description: "Transforming ideas into impactful solutions.",
    },
    {
      title: "Leadership",
      color: "text-red-700",
      description: "Building future leaders and changemakers.",
    },
    {
      title: "Networking",
      color: "text-blue-600",
      description: "Connecting students with professionals worldwide.",
    },
    {
      title: "Research",
      color: "text-green-600",
      description: "Exploring emerging technologies and discoveries.",
    },
    {
      title: "Learning",
      color: "text-violet-600",
      description: "Workshops, hackathons, and technical sessions.",
    },
    {
      title: "Community",
      color: "text-pink-600",
      description: "Growing through collaboration and teamwork.",
    },
  ];

  return (
    <section className="bg-red-700 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-white">
          Why IEEE?
        </h2>

        <div className="w-24 h-1 bg-amber-400 mx-auto mt-3 mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                bg-amber-50
                rounded-xl
                p-6
                shadow-lg
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <h3
                className={`text-2xl font-bold mb-3 ${feature.color}`}
              >
                {feature.title}
              </h3>

              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default High;