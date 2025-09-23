import React from "react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold mb-4">Dashboard Sidebar</h2>
      <ul className="space-y-2">
        <li className="hover:bg-gray-100 p-2 rounded">Home</li>
        <li className="hover:bg-gray-100 p-2 rounded">Analytics</li>
        <li className="hover:bg-gray-100 p-2 rounded">Settings</li>
      </ul>
    </div>
  );
}
