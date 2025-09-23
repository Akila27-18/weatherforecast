import React from "react";

export default function ImageCard({ src, alt }) {
  return (
    <div className="overflow-hidden rounded-xl shadow hover:shadow-lg transition">
      <img
        src={src}
        alt={alt}
        loading="lazy" // Lazy loading
        className="w-full h-64 object-cover"
      />
    </div>
  );
}
