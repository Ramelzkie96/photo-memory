import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      
      {/* Logo / App Name */}
      <h1 className="text-xl font-bold text-gray-800">
        📸 MemoryApp
      </h1>

      {/* Navigation Links */}
      <ul className="hidden md:flex gap-6 text-gray-600 font-medium">
        <li className="hover:text-blue-500 cursor-pointer">Dashboard</li>
        <li className="hover:text-blue-500 cursor-pointer">Timeline</li>
        <li className="hover:text-blue-500 cursor-pointer">Favorites</li>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <button className="bg-blue-500 text-white px-4 py-2 cursor-pointer rounded-lg hover:bg-blue-600">
          Upload
        </button>

        {/* Profile */}
        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
      </div>
    </nav>
  );
};

export default Navbar;