import React, { useState, useCallback } from "react";

// Memoized Button Component
const IncrementButton = React.memo(({ onIncrement }) => {
  console.log("🔄 Button rendered");
  return (
    <button
      onClick={onIncrement}
      className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-2xl shadow-md hover:bg-blue-600 transition"
    >
      Increment
    </button>
  );
});

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [dummy, setDummy] = useState(0); // Unrelated state for testing memoization

  // useCallback to memoize function reference
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6">Counter with Memoized Button</h1>

        {/* Counter Display */}
        <p className="text-xl mb-6">Count: {count}</p>

        {/* Memoized Button */}
        <IncrementButton onIncrement={handleIncrement} />

        {/* Dummy state to show button doesn't re-render */}
        <div className="mt-6">
          <p className="mb-2">Dummy state: {dummy}</p>
          <button
            onClick={() => setDummy(dummy + 1)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
          >
            Update Dummy
          </button>
        </div>
      </div>
    </div>
  );
}
