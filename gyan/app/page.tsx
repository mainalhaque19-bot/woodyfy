"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";

export default function LandingPage() {
    const router = useRouter();

    useEffect(() => {
        // Simulate loading check
        const timer = setTimeout(() => {
            // Check if user is logged in (mock)
            const isLoggedIn = false;
            if (isLoggedIn) {
                router.push("/home");
            } else {
                router.push("/login");
            }
        }, 2500);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
            <div className="mb-4 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-6 shadow-[0_0_40px_rgba(99,102,241,0.5)] animate-pulse">
                <BookOpen className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Gyanvaese
            </h1>
            <p className="mt-2 text-sm text-gray-500 animate-pulse">Loading experience...</p>
        </div>
    );
}
