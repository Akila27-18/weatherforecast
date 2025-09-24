import React from "react";
import { Link } from "react-router-dom";

const Checkout = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Checkout Page</h1>
      <p className="mb-4">This is where users can review their cart and complete the purchase.</p>
      <Link
        to="/"
        className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default Checkout;
