"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Download, RefreshCw, Check } from "lucide-react";
import { useWalk } from "@/context/WalkContext";
import { useRouter } from "next/navigation";

export function PixelArtGenerator() {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [pixelSize, setPixelSize] = useState(8);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const { setCustomDogIcon } = useWalk();
    const router = useRouter();
    const [isSaved, setIsSaved] = useState(false);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImageSrc(event.target?.result as string);
                setIsSaved(false);
            };
            reader.readAsDataURL(file);
        }
    };

    useEffect(() => {
        if (imageSrc && canvasRef.current) {
            const img = new Image();
            img.src = imageSrc;
            img.onload = () => {
                const canvas = canvasRef.current!;
                const ctx = canvas.getContext("2d")!;

                // Set canvas dimensions
                const size = 300; // Fixed size for preview
                canvas.width = size;
                canvas.height = size;

                // Draw original scaled down
                // 1. Draw tiny image (pixelation step)
                const tinyCanvas = document.createElement("canvas");
                const tinyCtx = tinyCanvas.getContext("2d")!;
                const w = size / pixelSize;
                const h = size / pixelSize;
                tinyCanvas.width = w;
                tinyCanvas.height = h;
                tinyCtx.drawImage(img, 0, 0, w, h);

                // 2. Draw back to main canvas with nearest-neighbor
                ctx.imageSmoothingEnabled = false;
                ctx.clearRect(0, 0, size, size);
                ctx.drawImage(tinyCanvas, 0, 0, w, h, 0, 0, size, size);
            };
        }
    }, [imageSrc, pixelSize]);

    const handleSave = () => {
        if (!canvasRef.current) return;
        const dataUrl = canvasRef.current.toDataURL("image/png");
        setCustomDogIcon(dataUrl);
        setIsSaved(true);

        // Optional: Feedback or redirect
        setTimeout(() => {
            router.push("/");
        }, 1000);
    };

    return (
        <div className="p-6 bg-paper rounded-xl shadow-sm border border-sage/20">
            <h2 className="text-xl font-serif font-bold text-ink mb-4">8-bit Dog Maker</h2>

            {!imageSrc ? (
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-sage/30 border-dashed rounded-lg cursor-pointer bg-white/50 hover:bg-white/80 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-10 h-10 text-sage mb-3" />
                        <p className="mb-2 text-sm text-sage"><span className="font-semibold">Click to upload</span> your dog's photo</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
            ) : (
                <div className="flex flex-col items-center">
                    <canvas
                        ref={canvasRef}
                        className="w-full max-w-[300px] aspect-square bg-white shadow-lg rounded-lg mb-6 border-4 border-white"
                    />

                    <div className="w-full max-w-[300px] space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold text-sage uppercase">Pixel Size</span>
                            <input
                                type="range"
                                min="4"
                                max="20"
                                step="2"
                                value={pixelSize}
                                onChange={(e) => setPixelSize(parseInt(e.target.value))}
                                className="w-full accent-terracotta h-2 bg-sage/20 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => setImageSrc(null)}
                                className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-sage/30 rounded-lg text-sage hover:bg-sage/10 transition-colors"
                            >
                                <RefreshCw className="w-4 h-4" /> Reset
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isSaved}
                                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg shadow-md transition-all ${isSaved ? "bg-sage text-white" : "bg-terracotta text-white hover:bg-terracotta/90"
                                    }`}
                            >
                                {isSaved ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                                {isSaved ? "Saved!" : "Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
