import React, { Suspense, lazy } from "react";
import { images } from "./data/images";

// Lazy load ImageCard component
const ImageCard = lazy(() => import("./components/ImageCard"));

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Image Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((src, idx) => (
          <Suspense
            fallback={
              <div className="h-64 bg-gray-200 animate-pulse rounded-xl"></div>
            }
            key={idx}
          >
            <ImageCard src={src} alt={`Image ${idx + 1}`} />
          </Suspense>
        ))}
      </div>
    </div>
  );
}
