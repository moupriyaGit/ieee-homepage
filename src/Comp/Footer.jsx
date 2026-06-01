import React from "react";

function Footer() {
  return (
    <footer className="bg-orange-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqJBqg-FpTpTnleyt_IPWKLdPxDJaC65dPrQ&s"
              alt="IEEE NIT Durgapur"
              className="h-14 mb-4"
            />

            <p className="text-gray-800 leading-relaxed">
              IEEE NIT Durgapur is committed to fostering innovation,
              technical excellence, and professional growth through
              events, workshops, and collaborative initiatives.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-800 mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-700">
              <li>About IEEE</li>
              <li>Events</li>
              <li>Collaborations</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-red-800 mb-4">
              Connect
            </h3>

            <div className="space-y-2 text-gray-700">
              <p>ieee@nitdgp.ac.in</p>
              <p>Instagram</p>
              <p>LinkedIn</p>
              <p>Facebook</p>
            </div>
          </div>

        </div>

        <div className="border-t border-red-800 mt-10 pt-6 text-center">
          <p className="text-gray-600">
            © 2026 IEEE NIT Durgapur. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;