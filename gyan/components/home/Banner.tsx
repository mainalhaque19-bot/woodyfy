"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const slides = [
    {
        id: 1,
        title: "Master Your Exams",
        subtitle: "Get top scores in Class 10",
        color: "from-blue-600 to-indigo-600",
    },
    {
        id: 2,
        title: "Video Lessons",
        subtitle: "Learn complex topics easily",
        color: "from-emerald-500 to-teal-500",
    },
    {
        id: 3,
        title: "Daily Practice",
        subtitle: "MCQs and Mock Tests",
        color: "from-orange-500 to-red-500",
    },
];

export default function Banner() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={cn(
                        "absolute inset-0 flex flex-col justify-center px-6 transition-opacity duration-1000 bg-gradient-to-r",
                        slide.color,
                        index === current ? "opacity-100" : "opacity-0"
                    )}
                >
                    <h2 className="text-3xl font-bold text-white mb-2">{slide.title}</h2>
                    <p className="text-white/90 font-medium">{slide.subtitle}</p>
                </div>
            ))}

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={cn(
                            "h-2 w-2 rounded-full transition-all",
                            idx === current ? "bg-white w-4" : "bg-white/50"
                        )}
                    />
                ))}
            </div>
        </div>
    );
}
