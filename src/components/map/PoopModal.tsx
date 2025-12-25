"use client";

import { X, Smile, Meh, Frown } from "lucide-react";

interface PoopModalProps {
    onClose: () => void;
    onSelect: (status: "Happy" | "Yes" | "Oh...") => void;
}

export function PoopModal({ onClose, onSelect }: PoopModalProps) {
    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-paper rounded-2xl shadow-xl w-full max-w-xs border-2 border-sage/20 overflow-hidden relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-sage hover:text-ink transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="p-6 text-center">
                    <h3 className="text-xl font-serif font-bold text-ink mb-2">Poop Check</h3>
                    <p className="text-sm text-sage mb-6">How was it today?</p>

                    <div className="grid grid-cols-1 gap-3">
                        <button
                            onClick={() => onSelect("Happy")}
                            className="flex items-center gap-3 p-3 bg-white/60 border border-sage/10 rounded-xl hover:bg-white hover:border-terracotta/50 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta group-hover:bg-terracotta group-hover:text-white transition-colors">
                                <Smile className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-ink">Happy!</div>
                                <div className="text-xs text-sage">Perfect healthy poop</div>
                            </div>
                        </button>

                        <button
                            onClick={() => onSelect("Yes")}
                            className="flex items-center gap-3 p-3 bg-white/60 border border-sage/10 rounded-xl hover:bg-white hover:border-terracotta/50 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors">
                                <Meh className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-ink">Yes!</div>
                                <div className="text-xs text-sage">It's okay</div>
                            </div>
                        </button>

                        <button
                            onClick={() => onSelect("Oh...")}
                            className="flex items-center gap-3 p-3 bg-white/60 border border-sage/10 rounded-xl hover:bg-white hover:border-terracotta/50 transition-all group"
                        >
                            <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-colors">
                                <Frown className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-ink">Oh...</div>
                                <div className="text-xs text-sage">Not so good</div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
