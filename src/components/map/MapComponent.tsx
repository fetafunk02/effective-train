"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useWalk, EventType } from "@/context/WalkContext";
import { Droplet, Dog } from "lucide-react";
import { PoopModal } from "./PoopModal";

// Fix Leaflet default icon issue in Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png";

// Default Dog Icon
const defaultDogHtml = `<div class="bg-terracotta text-paper rounded-full p-1 border-2 border-paper shadow-lg flex items-center justify-center w-full h-full"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 4.916-5 7 6.667-1.667 9 0 14 0 1.272 2.295.456 5.867-1 8-2.61 1.029-3.487-1.428-4-3-2.545 1.066-5.835-1.928-8-4 .773-1.655 2.146-2.909 3-4 .34-1.206 1-3 4.5-1.828z"/></svg></div>`;

const peeIcon = L.divIcon({
    html: `<div class="bg-blue-400 text-white rounded-full p-1 border-2 border-white shadow-md flex items-center justify-center w-full h-full"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg></div>`,
    className: "bg-transparent",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
});

const poopIcon = L.divIcon({
    html: `<div class="bg-terracotta text-white rounded-full p-1 border-2 border-white shadow-md flex items-center justify-center w-full h-full"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 4.916-5 7 6.667-1.667 9 0 14 0 1.272 2.295.456 5.867-1 8-2.61 1.029-3.487-1.428-4-3-2.545 1.066-5.835-1.928-8-4 .773-1.655 2.146-2.909 3-4 .34-1.206 1-3 4.5-1.828z"/></svg></div>`,
    className: "bg-transparent",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
});

// Component to handle auto-panning to current dog position
function MapCenterUpdater({ position }: { position: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.panTo(position);
    }, [position, map]);
    return null;
}

export default function MapComponent() {
    const { logs, addLog, isWalking, currentPosition, customDogIcon } = useWalk();
    const [showPoopModal, setShowPoopModal] = useState(false);

    // Prepare Dynamic Icon
    const currentDogIcon = L.divIcon({
        html: customDogIcon
            ? `<div class="bg-paper text-paper rounded-full border-2 border-sage/50 shadow-lg w-full h-full overflow-hidden"><img src="${customDogIcon}" class="w-full h-full object-cover pixelated" /></div>`
            : defaultDogHtml,
        className: "bg-transparent",
        iconSize: [40, 40],
        iconAnchor: [20, 20],
    });

    const handleAction = (type: EventType) => {
        if (type === "POOP") {
            setShowPoopModal(true);
        } else {
            addLog(type, currentPosition);
        }
    };

    const handlePoopSelect = (status: "Happy" | "Yes" | "Oh...") => {
        addLog("POOP", currentPosition, status);
        setShowPoopModal(false);
    };

    return (
        <div className="w-full h-full relative isolate">
            <MapContainer
                center={currentPosition}
                zoom={17} // Zoomed in a bit more for smartphone
                scrollWheelZoom={true}
                className="w-full h-full z-0"
                zoomControl={false}
                style={{ background: "#F9F5E3" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    className="map-tiles-paper"
                />

                <MapCenterUpdater position={currentPosition} />

                <Marker position={currentPosition} icon={currentDogIcon}>
                    <Popup>My Dog</Popup>
                </Marker>

                {/* Render Event Markers */}
                {logs.map(log =>
                    log.coordinates && (log.type === 'PEE' || log.type === 'POOP') ? (
                        <Marker
                            key={log.id}
                            position={log.coordinates}
                            icon={log.type === 'PEE' ? peeIcon : poopIcon}
                        />
                    ) : null
                )}
            </MapContainer>

            {/* Action Buttons Overlay - Only show when walking */}
            {isWalking && (
                <div className="absolute bottom-24 right-4 z-[1000] flex flex-col gap-3">
                    <button
                        onClick={() => handleAction("PEE")}
                        className="w-14 h-14 bg-white/90 rounded-full shadow-lg border-2 border-blue-200 flex items-center justify-center text-blue-400 active:scale-90 transition-transform"
                        aria-label="Record Pee"
                    >
                        <Droplet className="w-6 h-6 fill-current" />
                    </button>
                    <button
                        onClick={() => handleAction("POOP")}
                        className="w-14 h-14 bg-white/90 rounded-full shadow-lg border-2 border-terracotta/30 flex items-center justify-center text-terracotta active:scale-90 transition-transform"
                        aria-label="Record Poop"
                    >
                        <Dog className="w-6 h-6" />
                    </button>
                </div>
            )}

            {/* Poop Modal */}
            {showPoopModal && (
                <PoopModal
                    onClose={() => setShowPoopModal(false)}
                    onSelect={handlePoopSelect}
                />
            )}

            <style jsx global>{`
        .map-tiles-paper {
          filter: sepia(0.5) contrast(0.9) brightness(1.1) hue-rotate(-10deg) saturate(0.6);
        }
        .pixelated {
            image-rendering: pixelated;
        }
      `}</style>
        </div>
    );
}
