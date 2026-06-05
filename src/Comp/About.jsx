import React from "react";
import { motion } from "motion/react";

const About = () => {
const features = [
{
icon: "🌍",
title: "Global Network",
desc: "Connecting students and professionals across the world.",
},
{
icon: "💡",
title: "Innovation",
desc: "Driving technological advancement for humanity.",
},
{
icon: "🎓",
title: "Professional Growth",
desc: "Building leadership, technical and career skills.",
},
];

return ( <section className="bg-white py-20 px-6"> <div className="max-w-6xl mx-auto">


    {/* Heading */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-14"
    >
      <h2 className="text-4xl font-bold text-blue-900 mb-4">
        About IEEE
      </h2>

      <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full mb-6"></div>

      <p className="text-xl text-gray-600 font-medium">
        Advancing Technology for Humanity
      </p>
    </motion.div>

    {/* Main Description */}

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto text-center mb-16"
    >
      <p className="text-gray-700 leading-relaxed text-lg">
        IEEE is the world's largest technical professional organization
        dedicated to advancing technology for the benefit of humanity.
        Through conferences, research, technical societies, standards,
        and educational initiatives, IEEE empowers students and
        professionals to innovate, collaborate, and create impact on a
        global scale.
      </p>
    </motion.div>

    {/* Feature Cards */}

    <div className="grid md:grid-cols-3 gap-8">

      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 60,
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
            y: -8,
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
          <div className="text-5xl mb-4">
            {feature.icon}
          </div>

          <h3 className="text-2xl font-bold text-blue-800 mb-3">
            {feature.title}
          </h3>

          <p className="text-gray-600">
            {feature.desc}
          </p>
        </motion.div>
      ))}
    </div>

  </div>
</section>

);
};

export default About;
