import React from "react";

const Nav = () => {
  return (
    <nav className="h-16 w-full bg-red-700 flex items-center justify-between px-8">

      <div className="flex items-center gap-6">

        <h4 className="uppercase font-bold text-white px-3 py-2 rounded-md hover:bg-amber-100 hover:text-red-700 cursor-pointer transition-all duration-300">
          HOME
        </h4>

        <h4 className="uppercase font-bold text-white px-3 py-2 rounded-md hover:bg-amber-100 hover:text-red-700 cursor-pointer transition-all duration-300">
          EVENTS
        </h4>

        <h4 className="uppercase font-bold text-white px-3 py-2 rounded-md hover:bg-amber-100 hover:text-red-700 cursor-pointer transition-all duration-300">
          TEAM
        </h4>

        <h4 className="uppercase font-bold text-white px-3 py-2 rounded-md hover:bg-amber-100 hover:text-red-700 cursor-pointer transition-all duration-300">
          ALUMNI
        </h4>

        <h4 className="uppercase font-bold text-white px-3 py-2 rounded-md hover:bg-amber-100 hover:text-red-700 cursor-pointer transition-all duration-300">
          CONTACT US
        </h4>

      </div>

      <img
        className="h-12 w-12 "
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqJBqg-FpTpTnleyt_IPWKLdPxDJaC65dPrQ&s"
        alt="IEEE Logo"
      />

    </nav>
  );
};

export default Nav;