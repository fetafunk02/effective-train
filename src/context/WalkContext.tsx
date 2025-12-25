"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useRef } from "react";

export type EventType = "PEE" | "POOP" | "START" | "END";

export interface Log {
    id: string;
    type: EventType;
    timestamp: Date;
    coordinates?: [number, number]; // Lat, Lng
    poopStatus?: "Happy" | "Yes" | "Oh..."; // For Poop events
}

interface WalkContextType {
    logs: Log[];
    isWalking: boolean;
    currentPosition: [number, number]; // [lat, lng]
    customDogIcon: string | null; // Data URL of the custom icon
    startWalk: () => void;
    endWalk: () => void;
    addLog: (type: EventType, coordinates?: [number, number], poopStatus?: Log["poopStatus"]) => void;
    setCustomDogIcon: (iconStr: string) => void;
}

const WalkContext = createContext<WalkContextType | undefined>(undefined);

export function WalkProvider({ children }: { children: ReactNode }) {
    const [logs, setLogs] = useState<Log[]>([]);
    const [isWalking, setIsWalking] = useState(false);
    const [currentPosition, setCurrentPosition] = useState<[number, number]>([35.6812, 139.7671]); // Default: Tokyo
    const [customDogIcon, setCustomDogIcon] = useState<string | null>(null);

    const watchIdRef = useRef<number | null>(null);

    // Initial position fetch
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setCurrentPosition([pos.coords.latitude, pos.coords.longitude]);
                },
                (err) => console.error("Error getting location", err),
                { enableHighAccuracy: true }
            );
        }
    }, []);

    const startWalk = () => {
        setIsWalking(true);
        addLog("START", currentPosition);

        // Start watching position
        if (navigator.geolocation) {
            watchIdRef.current = navigator.geolocation.watchPosition(
                (pos) => {
                    setCurrentPosition([pos.coords.latitude, pos.coords.longitude]);
                },
                (err) => console.error("Error watching location", err),
                {
                    enableHighAccuracy: true,
                    maximumAge: 0
                }
            );
        }
    };

    const endWalk = () => {
        setIsWalking(false);
        addLog("END", currentPosition);

        // Stop watching
        if (watchIdRef.current !== null) {
            navigator.geolocation.clearWatch(watchIdRef.current);
            watchIdRef.current = null;
        }
    };

    const addLog = (type: EventType, coordinates?: [number, number], poopStatus?: Log["poopStatus"]) => {
        const newLog: Log = {
            id: crypto.randomUUID(),
            type,
            timestamp: new Date(),
            coordinates: coordinates || currentPosition,
            poopStatus,
        };
        setLogs((prev) => [newLog, ...prev]);
    };

    return (
        <WalkContext.Provider
            value={{
                logs,
                isWalking,
                currentPosition,
                customDogIcon,
                startWalk,
                endWalk,
                addLog,
                setCustomDogIcon
            }}
        >
            {children}
        </WalkContext.Provider>
    );
}

export function useWalk() {
    const context = useContext(WalkContext);
    if (context === undefined) {
        throw new Error("useWalk must be used within a WalkProvider");
    }
    return context;
}
