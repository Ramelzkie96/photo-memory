import React, { useState } from "react";
import { useParams } from "react-router-dom";

const CategoryPage = () => {
  const { id } = useParams();

  const [activeMenu, setActiveMenu] = useState(null);
  const [favorites, setFavorites] = useState({});

  // Demo photos (you will replace this with PHP later)
  const photos = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      title: "Beach Sunset 🌊",
      date: "April 10, 2026",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      title: "Ocean View 🌴",
      date: "April 12, 2026",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      title: "Beach Walk 🚶‍♂️",
      date: "April 15, 2026",
    },
  ];

  const toggleMenu = (e, id) => {
    e.stopPropagation();
    setActiveMenu(activeMenu === id ? null : id);
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleRename = (e, id) => {
    e.stopPropagation();
    alert(`Rename photo ${id}`);
    setActiveMenu(null);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    alert(`Delete photo ${id}`);
    setActiveMenu(null);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <h2 className="text-2xl font-bold">Category #{id}</h2>
      <p className="text-gray-500 mb-6">
        All photos inside this category
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* Image */}
            <div className="relative">

              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-52 object-cover"
              />

              {/* ❤️ Favorite */}
              <button
                onClick={(e) => toggleFavorite(e, photo.id)}
                className="absolute top-3 left-3 bg-white/90 hover:bg-white w-9 h-9 rounded-full shadow flex items-center justify-center transition"
              >
                {favorites[photo.id] ? "❤️" : "🤍"}
              </button>

              {/* ⋮ Menu */}
              <button
                onClick={(e) => toggleMenu(e, photo.id)}
                className="absolute top-3 right-3 bg-white/90 hover:bg-white w-9 h-9 rounded-full shadow flex items-center justify-center text-xl transition"
              >
                ⋮
              </button>

              {/* Dropdown */}
              {activeMenu === photo.id && (
                <div className="absolute top-14 right-3 w-40 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20">
                  
                  <button
                    onClick={(e) => handleRename(e, photo.id)}
                    className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                  >
                    ✏️ Rename
                  </button>

                  <button
                    onClick={(e) => handleDelete(e, photo.id)}
                    className="w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 text-left"
                  >
                    🗑️ Delete
                  </button>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{photo.title}</h3>
              <p className="text-sm text-gray-500">{photo.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;