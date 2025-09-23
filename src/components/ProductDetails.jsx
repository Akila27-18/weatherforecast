import React from "react";

export default function ProductDetails() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Product Details</h2>
      <p className="text-gray-700 mb-2">
        This is a high-quality laptop with the latest specs for professionals and gamers.
      </p>
      <p className="text-lg font-bold">$1200</p>
      <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
        Add to Cart
      </button>
    </div>
  );
}
