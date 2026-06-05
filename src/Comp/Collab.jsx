import React from "react";
import { motion } from "motion/react";

function Collab() {
return ( <section className="bg-white py-16 px-6"> <div className="max-w-4xl mx-auto">


    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-4xl font-bold text-center text-blue-800"
    >
      Collaborations
    </motion.h2>

    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-24 h-1 bg-blue-800 mx-auto mt-3 mb-12 rounded-full"
    ></motion.div>

    {/* Logos */}
    <div className="flex flex-wrap justify-center items-center gap-10">

      {[
        {
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDzR1LiyX_6UdTc_1PQqTTyH5CSIPOSkPiLg&s",
          alt: "Unity",
          className: "h-18 object-contain",
        },
        {
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDXhBEoyFnvuKFj3SzT6hdUuIK9GVnR0UIog&s",
          alt: "IEEE Kolkata Section",
          className: "h-14 object-contain",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/en/4/47/IEEE_Computer.png",
          alt: "IEEE Computer Society",
          className: "h-14 object-contain",
        },
        {
          src: "https://edu.ieee.org/in-nitdgp/wp-content/uploads/sites/969/2022/11/ieeesbju.07130cf5-1024x517.png",
          alt: "IEEE Jadavpur University",
          className: "h-18 object-contain",
        },
        {
          src: "https://avatars.githubusercontent.com/u/17415213?s=280&v=4",
          alt: "Intel Software",
          className: "h-16 w-16 object-contain",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Global_Shapers_Logo.svg/500px-Global_Shapers_Logo.svg.png",
          alt: "Global Shapers Community",
          className: "h-18 object-contain",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/960px-Cisco_logo_blue_2016.svg.png",
          alt: "Cisco",
          className: "h-14 object-contain",
        },
        {
          src: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2.0,f_auto,g_center,h_1080,q_100,w_1080/v1/gcs/platform-data-goog/chapter_banners/GDG_KOLKATA_NEW_wpOi7rK.png",
          alt: "GDG Kolkata",
          className: "h-32 w-32 object-contain",
        },
        {
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnVV8S7td_cb_zs0eS3bPtuMUiP2aR1LfHxw&s",
          alt: "Townscript",
          className: "h-32 w-32 object-contain",
        },
      ].map((logo, index) => (
        <motion.img
          key={index}
          src={logo.src}
          alt={logo.alt}
          className={logo.className}
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: index * 0.08,
          }}
          whileHover={{
            scale: 1.05,
          }}
        />
      ))}

    </div>

  </div>
</section>

);
}

export default Collab;
