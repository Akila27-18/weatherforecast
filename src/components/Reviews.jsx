import React from "react";

export default function Reviews() {
  const reviews = [
    { id: 1, user: "Alice", comment: "Amazing product, totally worth it!" },
    { id: 2, user: "Bob", comment: "Solid build quality and fast performance." },
    { id: 3, user: "Charlie", comment: "Battery life could be better, but overall great." },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Customer Reviews</h2>
      <ul className="space-y-3">
        {reviews.map((review) => (
          <li key={review.id} className="border-b pb-2">
            <p className="font-medium">{review.user}</p>
            <p className="text-gray-600">{review.comment}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
