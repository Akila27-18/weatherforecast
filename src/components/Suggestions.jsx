import React from "react";

export default function Suggestions() {
  const products = [
    { id: 1, name: "Gaming Mouse", price: 50 },
    { id: 2, name: "Mechanical Keyboard", price: 100 },
    { id: 3, name: "Wireless Headset", price: 150 },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">You May Also Like</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="p-4 border rounded-lg hover:shadow-md transition">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-gray-600">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
