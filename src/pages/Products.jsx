import React from "react";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6">Products Page</h1>
      <p className="mb-4">Here you can list your products for the e-commerce website.</p>
      <Link
        to="/checkout"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Go to Checkout
      </Link>
    </div>
  );
};

export default Products;
