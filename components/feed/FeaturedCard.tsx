"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Users } from "lucide-react";

interface FeaturedCardProps {
    title: string;
    location: string;
    members: string; // e.g., "3.2k"
    imageSrc: string;
    alt: string;
    isActive?: boolean;
    activeText?: string;
    onJoin?: () => void;
    className?: string;
}

export function FeaturedCard({
    title,
    location,
    members,
    imageSrc,
    alt,
    isActive = false,
    activeText = "Muy Activo",
    onJoin,
    className
}: FeaturedCardProps) {
    return (
        <div className={cn("snap-center shrink-0 w-64 h-80 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer", className)}>
            <img
                src={imageSrc}
                alt={alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

            {isActive && (
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                        {activeText}
                    </span>
                </div>
            )}

            <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <h3 className="text-xl font-bold mb-1 leading-tight">{title}</h3>
                <div className="flex items-center text-xs text-gray-300 mb-3 space-x-3">
                    <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {location}</span>
                    <span className="flex items-center"><Users className="w-3.5 h-3.5 mr-1" /> {members}</span>
                </div>
                <Button
                    onClick={onJoin}
                    className="w-full bg-brand-primary text-black font-bold hover:bg-green-400 transition-colors"
                >
                    Unirme
                </Button>
            </div>
        </div>
    );
}
