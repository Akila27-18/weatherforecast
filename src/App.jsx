import React, { Suspense, lazy } from "react";

// Lazy imports
const ProductDetails = lazy(() => import("./components/ProductDetails"));
const Reviews = lazy(() => import("./components/Reviews"));
const Suggestions = lazy(() => import("./components/Suggestions"));

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center mb-8">E-Commerce Product Page</h1>

        {/* Product Details */}
        <Suspense fallback={<div className="p-6 bg-white rounded-xl shadow">Loading product details...</div>}>
          <ProductDetails />
        </Suspense>

        {/* Reviews */}
        <Suspense fallback={<div className="p-6 bg-white rounded-xl shadow">Loading reviews...</div>}>
          <Reviews />
        </Suspense>

        {/* Suggestions */}
        <Suspense fallback={<div className="p-6 bg-white rounded-xl shadow">Loading suggestions...</div>}>
          <Suggestions />
        </Suspense>
      </div>
    </div>
  );
}
