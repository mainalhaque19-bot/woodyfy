"use client";

import Banner from "@/components/home/Banner";
import FeatureCard from "@/components/home/FeatureCard";
import { BookOpen, PlayCircle, Youtube, Instagram } from "lucide-react";
import { useState } from "react";

export default function HomePage() {
    const [selectedSection, setSelectedSection] = useState<"video" | "note" | null>(null);

    // Mock function to simulate navigation or selection
    const handleSelection = (section: "video" | "note") => {
        setSelectedSection(section);
        console.log(`Selected ${section}`);
        // In real app, this would navigate or show a modal
    };

    return (
        <div className="flex flex-col space-y-6 p-4 pb-24">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-800">
                        {/* Profile Image Placeholder */}
                        <div className="flex h-full w-full items-center justify-center text-xs font-bold text-gray-400">
                            IMG
                        </div>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white">Hi, Student</h1>
                        <p className="text-xs text-gray-400">Class 10</p>
                    </div>
                </div>
                <button className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
                    <span className="sr-only">Notifications</span>
                    🔔
                </button>
            </div>

            <Banner />

            <div className="grid grid-cols-2 gap-4">
                <FeatureCard
                    title="Notes"
                    icon={BookOpen}
                    color="from-rose-500 to-pink-600"
                    onClick={() => handleSelection("note")}
                />
                <FeatureCard
                    title="Videos"
                    icon={PlayCircle}
                    color="from-blue-500 to-cyan-500"
                    onClick={() => handleSelection("video")}
                />
            </div>

            {/* Socials */}
            <div className="flex space-x-4">
                <a href="#" className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/30">
                    <Youtube className="h-5 w-5" />
                    Subscribe
                </a>
                <a href="#" className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-pink-600 py-3 text-sm font-bold text-white shadow-lg shadow-pink-600/30">
                    <Instagram className="h-5 w-5" />
                    Follow
                </a>
            </div>

            {/* Subject Section Context (Hidden for now until clicked) */}
            {selectedSection && (
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h3 className="mb-4 text-lg font-semibold text-white">
                        Select Subject for {selectedSection === "note" ? "Notes" : "Videos"}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        {["English", "Maths", "Science", "Social Science", "Assamese"].map((sub) => (
                            <button key={sub} className="rounded-lg bg-gray-800 p-3 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white">
                                {sub}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
