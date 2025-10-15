import React from "react";

export default function ProductItem({ product, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      <img
        src={product.image || "https://via.placeholder.com/300x200?text=No+Image"}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
        <p className="text-gray-600 text-sm mt-1 flex-grow">
          {product.description?.slice(0, 60) || "No description available."}
        </p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-indigo-600 font-bold text-lg">
            ${product.price?.toFixed(2) || "0.00"}
          </span>
          <div className="flex gap-2">
            <button
              onClick={onEdit}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
            >
              Edit
            </button>
            <button
              onClick={onDelete}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
