import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate();

  const categories = [
    {
      id: 1,
      title: "Beach 🌊",
      cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      totalPhotos: 12,
    },
    {
      id: 2,
      title: "City Lights 🌆",
      cover: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
      totalPhotos: 8,
    },
    {
      id: 3,
      title: "Mountain Trip ⛰️",
      cover: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      totalPhotos: 5,
    },
  ];

  const goToCategory = (id) => {
    navigate(`/category/${id}`);
  };

  const toggleMenu = (e, id) => {
    e.stopPropagation(); // IMPORTANT: prevents card click
    setActiveMenu(activeMenu === id ? null : id);
  };

  const handleRename = (e, id) => {
    e.stopPropagation();
    alert(`Rename category ${id}`);
    setActiveMenu(null);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    alert(`Delete category ${id}`);
    setActiveMenu(null);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => goToCategory(cat.id)}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={cat.cover}
                alt={cat.title}
                className="w-full h-48 object-cover"
              />

              {/* 3-dot */}
              <button
                onClick={(e) => toggleMenu(e, cat.id)}
                className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700 w-9 h-9 rounded-full shadow flex items-center justify-center text-xl"
              >
                ⋮
              </button>

              {/* Dropdown */}
              {activeMenu === cat.id && (
                <div className="absolute top-14 right-3 w-40 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20">
                  <button
                    onClick={(e) => handleRename(e, cat.id)}
                    className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                  >
                    ✏️ Rename
                  </button>

                  <button
                    onClick={(e) => handleDelete(e, cat.id)}
                    className="w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 text-left"
                  >
                    🗑️ Delete
                  </button>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{cat.title}</h3>
              <p className="text-sm text-gray-500">
                {cat.totalPhotos} Photos
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;