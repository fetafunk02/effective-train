"use client";

import MapWrapper from "@/components/map/MapWrapper";
import { useWalk } from "@/context/WalkContext";
import { Play, Square } from "lucide-react";

export default function Home() {
  const { isWalking, startWalk, endWalk } = useWalk();

  return (
    <div className="w-full h-[calc(100vh-4rem)] relative">
      <MapWrapper />

      {/* Top Overlay */}
      <div className="absolute top-4 left-4 z-[1000] bg-paper/90 p-4 rounded-lg shadow-sm border border-sage/20 backdrop-blur-sm pointer-events-none">
        <h1 className="text-2xl font-bold font-serif text-ink">Nawabari</h1>
        <div className="flex items-center gap-2 mt-1">
          <span className={`w-2 h-2 rounded-full ${isWalking ? "bg-terracotta animate-pulse" : "bg-sage"}`}></span>
          <p className="text-xs text-sage">{isWalking ? "Walk in progress" : "Ready to walk"}</p>
        </div>
      </div>

      {/* Start/Stop Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000]">
        {!isWalking ? (
          <button
            onClick={startWalk}
            className="bg-ink text-paper px-8 py-3 rounded-full font-serif font-bold shadow-lg flex items-center gap-2 hover:bg-black transition-colors"
          >
            <Play className="w-4 h-4" fill="currentColor" />
            Start Walk
          </button>
        ) : (
          <button
            onClick={endWalk}
            className="bg-terracotta text-white px-8 py-3 rounded-full font-serif font-bold shadow-lg flex items-center gap-2 hover:bg-red-600 transition-colors"
          >
            <Square className="w-4 h-4" fill="currentColor" />
            End Walk
          </button>
        )}
      </div>
    </div>
  );
}
