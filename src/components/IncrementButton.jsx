import React from "react";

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

export default IncrementButton;
