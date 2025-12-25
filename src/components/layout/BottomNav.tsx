"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, BookOpen, Settings } from "lucide-react";

export function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-paper border-t-2 border-sage/30 pb-safe">
            <div className="flex justify-around items-center h-16 max-w-md mx-auto relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sage/20 to-transparent" />

                <Link
                    href="/"
                    className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-300 ${isActive("/") ? "text-terracotta" : "text-sage hover:text-ink"
                        }`}
                >
                    <Map className={`w-6 h-6 ${isActive("/") ? "animate-bounce-slight" : ""}`} />
                    <span className="text-xs font-serif mt-1 font-bold">Walk</span>
                </Link>

                <div className="w-px h-8 bg-sage/20" />

                <Link
                    href="/diary"
                    className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-300 ${isActive("/diary") ? "text-terracotta" : "text-sage hover:text-ink"
                        }`}
                >
                    <BookOpen className={`w-6 h-6 ${isActive("/diary") ? "animate-bounce-slight" : ""}`} />
                    <span className="text-xs font-serif mt-1 font-bold">Diary</span>
                </Link>

                <div className="w-px h-8 bg-sage/20" />

                <Link
                    href="/settings"
                    className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-300 ${isActive("/settings") ? "text-terracotta" : "text-sage hover:text-ink"
                        }`}
                >
                    <Settings className={`w-6 h-6 ${isActive("/settings") ? "animate-bounce-slight" : ""}`} />
                    <span className="text-xs font-serif mt-1 font-bold">Settings</span>
                </Link>
            </div>
        </nav>
    );
}
