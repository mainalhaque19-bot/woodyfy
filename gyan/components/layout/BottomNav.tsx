"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FileText, User, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BottomNav() {
    const pathname = usePathname();

    const links = [
        { href: "/home", label: "Home", icon: Home },
        { href: "/exam", label: "Exam", icon: GraduationCap },
        { href: "/pdf", label: "PDF", icon: FileText },
        { href: "/profile", label: "Profile", icon: User },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/80 backdrop-blur-lg pb-safe">
            <div className="flex h-16 items-center justify-around px-2">
                {links.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex flex-col items-center justify-center space-y-1 rounded-xl px-4 py-2 transition-all duration-200",
                                isActive
                                    ? "text-indigo-400"
                                    : "text-gray-400 hover:text-gray-200"
                            )}
                        >
                            <Icon
                                className={cn(
                                    "h-6 w-6 transition-all",
                                    isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" : ""
                                )}
                            />
                            <span className="text-[10px] font-medium">{label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
