import React, { Suspense, lazy } from "react";

// Lazy loaded components
const Sidebar = lazy(() => import("./components/Sidebar"));
const Header = lazy(() => import("./components/Header"));
const Content = lazy(() => import("./components/Content"));

export default function App() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <Suspense fallback={<div className="w-64 bg-gray-200 p-4">Loading Sidebar...</div>}>
        <Sidebar />
      </Suspense>

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Suspense fallback={<div className="h-16 bg-gray-300 p-4">Loading Header...</div>}>
          <Header />
        </Suspense>

        {/* Main Content */}
        <Suspense fallback={<div className="flex-1 p-6">Loading Content...</div>}>
          <Content />
        </Suspense>
      </div>
    </div>
  );
}
