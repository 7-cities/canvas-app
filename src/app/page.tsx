"use client";

import dynamic from "next/dynamic";

const CanvasApp = dynamic(() => import("@/components/CanvasApp"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="text-gray-500">Loading canvas...</div>
    </div>
  ),
});

export default function Home() {
  return <CanvasApp />;
}
