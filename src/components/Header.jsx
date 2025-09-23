import React from "react";

export default function Header() {
  return (
    <header className="h-16 bg-white shadow-md flex items-center justify-between px-6">
      <h1 className="text-2xl font-bold">Dashboard Header</h1>
      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">Profile</button>
    </header>
  );
}
