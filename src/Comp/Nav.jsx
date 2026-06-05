import React from "react";

const Nav = () => {
  return (
    <nav className="h-16 w-full bg-blue-800 flex items-center justify-between px-8">

      {/* Logo */}
      <div>
        <img
          className="h-12 w-12"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqJBqg-FpTpTnleyt_IPWKLdPxDJaC65dPrQ&s"
          alt="IEEE Logo"
        />
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-8 text-sm font-medium">

        <h4 className="cursor-pointer px-3 py-2 rounded-full text-white hover:bg-white hover:text-blue-800 transition-all duration-300">
          Home
        </h4>

        <h4 className="cursor-pointer px-3 py-2 rounded-full text-white hover:bg-white hover:text-blue-800 transition-all duration-300">
          Events
        </h4>

        <h4 className="cursor-pointer px-3 py-2 rounded-full text-white hover:bg-white hover:text-blue-800 transition-all duration-300">
          Team
        </h4>

        <h4 className="cursor-pointer px-3 py-2 rounded-full text-white hover:bg-white hover:text-blue-800 transition-all duration-300">
          Alumni
        </h4>

        <h4 className="cursor-pointer px-3 py-2 rounded-full text-white hover:bg-white hover:text-blue-800 transition-all duration-300">
          Contact Us
        </h4>

      </div>

    </nav>
  );
};

export default Nav;