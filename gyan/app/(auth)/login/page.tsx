"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen } from "lucide-react";

export default function LoginPage() {
    const [loading, setLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate login
        setTimeout(() => {
            setLoading(false);
            window.location.href = "/";
        }, 1500);
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black p-4 text-white">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-white/10 p-8 backdrop-blur-lg shadow-xl border border-white/20">
                <div className="flex flex-col items-center space-y-2">
                    <div className="rounded-full bg-indigo-500 p-3 shadow-lg shadow-indigo-500/50">
                        <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
                    <p className="text-sm text-gray-300">
                        Sign in to continue your learning journey
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Email / Username
                        </label>
                        <Input
                            type="text"
                            placeholder="student@example.com"
                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-indigo-500"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Password
                            </label>
                            <Link
                                href="/forgot-password"
                                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                            >
                                Forgot Password?
                            </Link>
                        </div>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-indigo-500"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all font-semibold h-11"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>

                <div className="text-center text-sm text-gray-400">
                    Don't have an account?{" "}
                    <Link
                        href="/signup"
                        className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}
