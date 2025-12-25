"use client";

import { useWalk } from "@/context/WalkContext";
import { Dog, Footprints, Clock, Smile, Droplet } from "lucide-react";

export default function DiaryPage() {
    const { logs } = useWalk();

    // Basic stats logic (In a real app, this would be more complex)
    const steps = logs.length * 150; // Mock 150 steps per log event just for demo
    const duration = logs.length > 0 ? "25m" : "0m";
    const poopDat = logs.filter(l => l.type === "POOP").length;

    return (
        <div className="min-h-full bg-paper p-6 pb-24">
            {/* Dashboard */}
            <header className="mb-8">
                <h1 className="text-3xl font-serif font-bold text-ink mb-2">Today's Dog</h1>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                    <DashboardCard icon={<Clock className="w-5 h-5 text-terracotta" />} label="Time" value={duration} />
                    <DashboardCard icon={<Footprints className="w-5 h-5 text-sage" />} label="Est. Steps" value={steps.toLocaleString()} />
                    <DashboardCard icon={<Dog className="w-5 h-5 text-gold" />} label="Poop" value={poopDat.toString()} />
                </div>
            </header>

            {/* Vertical Timeline (Hobonichi Style) */}
            <div className="relative border-l-2 border-sage/30 ml-4 pl-8 space-y-8 min-h-[50vh]">
                {logs.length === 0 && (
                    <div className="text-sage/60 italic text-sm py-10">
                        No logs yet today. Go for a walk!
                    </div>
                )}

                {logs.map((event) => (
                    <div key={event.id} className="relative fade-in-up">
                        {/* Timeline Dot */}
                        <div className={`absolute -left-[39px] w-5 h-5 rounded-full border-2 border-paper flex items-center justify-center z-10
              ${event.type === 'START' || event.type === 'END' ? 'bg-ink' :
                                event.type === 'PEE' ? 'bg-blue-400' : 'bg-terracotta'}`}
                        >
                            {/* Mini icon inside dot for fun */}
                            {event.type === 'PEE' && <Droplet className="w-3 h-3 text-white" />}
                            {event.type === 'POOP' && <Dog className="w-3 h-3 text-white" />}
                        </div>

                        <div className="flex items-baseline justify-between mb-1">
                            <span className="font-mono text-sm text-sage">
                                {event.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <span className="text-xs font-bold text-terracotta/80 uppercase tracking-widest">{event.type}</span>
                        </div>

                        <div className="bg-white/50 p-4 rounded-lg shadow-sm border border-sage/10 relative overflow-hidden group hover:shadow-md transition-shadow">
                            {/* Hobonichi grid background */}
                            <div className="absolute inset-0 opacity-[0.03] bg-[size:20px_20px] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)]" />

                            <h3 className="font-serif text-lg text-ink font-medium relative z-10">
                                {event.type === 'START' && "Morning Walk Started"}
                                {event.type === 'END' && "Walk Ended"}
                                {event.type === 'PEE' && "Pee Spot"}
                                {event.type === 'POOP' && "Done Poop!"}
                            </h3>

                            {event.poopStatus && (
                                <div className="mt-2 flex gap-2 items-center text-sm text-terracotta">
                                    <Smile className="w-4 h-4" />
                                    <span>{event.poopStatus}</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function DashboardCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex-shrink-0 bg-white/60 p-4 rounded-xl border border-sage/10 min-w-[100px] shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
                {icon}
                <span className="text-xs text-sage font-bold uppercase">{label}</span>
            </div>
            <div className="text-2xl font-serif font-bold text-ink">{value}</div>
        </div>
    );
}
