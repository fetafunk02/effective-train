"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

export default function MapWrapper() {
    const Map = useMemo(
        () =>
            dynamic(() => import("./MapComponent"), {
                loading: () => <div className="w-full h-full flex items-center justify-center bg-paper text-sage animate-pulse">Loading Map...</div>,
                ssr: false,
            }),
        []
    );

    return <Map />;
}
