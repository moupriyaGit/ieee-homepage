import React from "react";
import { motion } from "motion/react";

const High = () => {
const highlights = [
{
number: "500+",
title: "Members",
},
{
number: "50+",
title: "Events",
},
{
number: "20+",
title: "Collaborations",
},
{
number: "10+",
title: "Years",
},
];

return ( <section className="bg-white py-20 px-6"> <div className="max-w-6xl mx-auto">


    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-4xl font-bold text-blue-900 text-center tracking-wide mb-14"
    >
      Highlights
    </motion.h2>

    <div className="grid md:grid-cols-4 gap-8">

      {highlights.map((item, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 80,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: index * 0.2,
          }}
          whileHover={{
            y: -10,
            scale: 1.03,
          }}
          className="
            bg-white
            border-t-4
            border-blue-700
            rounded-2xl
            shadow-lg
            p-8
            text-center
          "
        >
          <h3 className="text-4xl font-bold text-blue-800 mb-3">
            {item.number}
          </h3>

          <p className="text-gray-700 font-medium">
            {item.title}
          </p>
        </motion.div>
      ))}

    </div>
  </div>
</section>

);
};

export default High;
