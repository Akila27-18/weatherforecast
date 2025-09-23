import React, { useState, useMemo } from "react";

export default function ListFilteringApp() {
  // Initial list of items
  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Mango",
    "Grapes",
    "Pineapple",
    "Blueberry",
    "Strawberry"
  ];

  const [search, setSearch] = useState("");
  const [counter, setCounter] = useState(0); // dummy state to show memoization

  // useMemo to optimize filtering
  const filteredItems = useMemo(() => {
    console.log("Filtering list...");
    return items.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, items]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          List Filtering App
        </h1>

        {/* Search box */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search items..."
          className="w-full p-2 border rounded-lg mb-4"
        />

        {/* Filtered list */}
        <ul className="space-y-2">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <li
                key={index}
                className="p-2 bg-gray-50 rounded-lg border text-gray-700"
              >
                {item}
              </li>
            ))
          ) : (
            <li className="text-gray-500 italic">No items found</li>
          )}
        </ul>

        {/* Counter to test memoization */}
        <div className="mt-6 text-center">
          <p className="mb-2">Counter: {counter}</p>
          <button
            onClick={() => setCounter(counter + 1)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md"
          >
            Increment Counter
          </button>
        </div>
      </div>
    </div>
  );
}
