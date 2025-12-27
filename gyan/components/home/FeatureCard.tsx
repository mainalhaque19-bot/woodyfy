import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
    title: string;
    icon: LucideIcon;
    color: string;
    onClick?: () => void;
}

export default function FeatureCard({ title, icon: Icon, color, onClick }: FeatureCardProps) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "relative flex h-32 w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br p-4 transition-transform active:scale-95 shadow-lg",
                color
            )}
        >
            <div className="absolute top-0 right-0 -mr-4 -mt-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
            <Icon className="mb-3 h-10 w-10 text-white drop-shadow-md" />
            <span className="text-lg font-bold text-white tracking-wide">{title}</span>
        </button>
    );
}
