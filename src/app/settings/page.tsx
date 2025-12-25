"use client";

import { PixelArtGenerator } from "@/components/settings/PixelArtGenerator";

export default function SettingsPage() {
    return (
        <div className="min-h-full bg-paper p-6 pb-24">
            <header className="mb-8">
                <h1 className="text-3xl font-serif font-bold text-ink mb-2">Settings</h1>
                <p className="text-sage">Customize your Nawabari experience</p>
            </header>

            <section className="space-y-6">
                <div>
                    <h2 className="text-lg font-bold text-ink mb-3 border-b-2 border-sage/10 pb-1">My Dog Icon</h2>
                    <PixelArtGenerator />
                </div>
            </section>
        </div>
    );
}
