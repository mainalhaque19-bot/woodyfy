"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen } from "lucide-react";

export default function SignupPage() {
    const [loading, setLoading] = useState(false);

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate signup
        setTimeout(() => {
            setLoading(false);
            window.location.href = "/login";
        }, 1500);
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-emerald-900 via-teal-900 to-black p-4 text-white">
            <div className="w-full max-w-md space-y-6 rounded-2xl bg-white/10 p-8 backdrop-blur-lg shadow-xl border border-white/20">
                <div className="flex flex-col items-center space-y-2">
                    <div className="rounded-full bg-emerald-500 p-3 shadow-lg shadow-emerald-500/50">
                        <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">Create Account</h1>
                    <p className="text-sm text-gray-300">
                        Join Gyanvaese today
                    </p>
                </div>

                <form onSubmit={handleSignup} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Username</label>
                            <Input
                                placeholder="Student Name"
                                className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-emerald-500"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Phone</label>
                            <Input
                                placeholder="9876543210"
                                className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-emerald-500"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input
                            type="email"
                            placeholder="student@example.com"
                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-emerald-500"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Class</label>
                        <select className="flex h-10 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                            <option value="" className="bg-gray-800">Select Class</option>
                            <option value="9" className="bg-gray-800">Class 9</option>
                            <option value="10" className="bg-gray-800">Class 10</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Password</label>
                        <Input
                            type="password"
                            placeholder="Create a strong password"
                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-emerald-500"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 transition-all font-semibold h-11 mt-2"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </Button>
                </form>

                <div className="text-center text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
}
