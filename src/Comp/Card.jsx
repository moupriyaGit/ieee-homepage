import React from "react";
import { motion } from "motion/react";

const Card = () => {
  return (
    <section className="bg-white py-20 px-6">

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center mb-16"
      >
        <h1 className="text-5xl font-bold text-blue-800 mb-4">
          IEEE NIT Durgapur
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Advancing Technology for Humanity
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-blue-800 text-white px-6 py-3 rounded-full font-semibold"
        >
          Explore Events
        </motion.button>
      </motion.div>

      {/* Featured Event Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ y: -8 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src="https://internshala-competitions.s3.ap-south-1.amazonaws.com/competitions/wp-content/uploads/2026/03/30175554/ChatGPT-Image-Mar-30-2026-05_55_35-PM.png"
            alt="Hackathon"
            className="h-52 w-full object-cover"
          />

          <div className="p-6">
            <h3 className="text-2xl font-bold text-blue-800 mb-2">
              Hackathon 2026
            </h3>

            <p className="text-gray-600">
              Innovation, teamwork and problem solving.
            </p>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ y: -8 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src="https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2FNvision.jpeg&w=1920&q=75"
            alt=""
            className="h-52 w-full object-cover"
          />

          <div className="p-6">
            <h3 className="text-2xl font-bold text-blue-800 mb-2">
              Technical Workshop
            </h3>

            <p className="text-gray-600">
              Hands-on learning with industry tools.
            </p>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          whileHover={{ y: -8 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src="https://www.ieee-nitdgp.in/_next/image?url=%2FEvents%2Fpcb-decoded.jpeg&w=1920&q=75"
            alt="Seminar"
            className="h-52 w-full object-cover"
          />

          <div className="p-6">
            <h3 className="text-2xl font-bold text-blue-800 mb-2">
              Speaker Session
            </h3>

            <p className="text-gray-600">
              Insights from experts and innovators.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Card;