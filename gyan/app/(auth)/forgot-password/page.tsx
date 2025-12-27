"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleReset = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate reset
        setTimeout(() => {
            setLoading(false);
            setSent(true);
        }, 1500);
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 p-4 text-white">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-zinc-900/50 p-8 ring-1 ring-white/10">
                <Link
                    href="/login"
                    className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Login
                </Link>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight">Forgot Password?</h1>
                    <p className="text-sm text-gray-400">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>
                </div>

                {sent ? (
                    <div className="rounded-lg bg-green-500/10 p-4 text-green-400 text-center">
                        <p>Check your email for the reset link!</p>
                    </div>
                ) : (
                    <form onSubmit={handleReset} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input
                                type="email"
                                placeholder="student@example.com"
                                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus-visible:ring-indigo-500"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-white text-black hover:bg-gray-200"
                            disabled={loading}
                        >
                            {loading ? "Sending Link..." : "Send Reset Link"}
                        </Button>
                    </form>
                )}
            </div>
        </div>
    );
}
