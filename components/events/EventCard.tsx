"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";

export type Difficulty = "Fácil" | "Medio" | "Difícil" | "Intermedio";

interface EventCardProps {
    title: string;
    date: string;
    time: string;
    location: string;
    imageSrc: string;
    alt: string;
    hostName: string;
    hostAvatar: string;
    difficulty: Difficulty;
    spotsLabel: string; // e.g., "3 lugares", "Lleno"
    isWaitlist?: boolean;
    onJoin?: () => void;
    className?: string;
}

const difficultyColors: Record<Difficulty, string> = {
    "Fácil": "bg-brand-primary",
    "Medio": "bg-yellow-500",
    "Difícil": "bg-red-500",
    "Intermedio": "bg-blue-400"
};

export function EventCard({
    title,
    date,
    time,
    location,
    imageSrc,
    alt,
    hostName,
    hostAvatar,
    difficulty,
    spotsLabel,
    isWaitlist = false,
    onJoin,
    className
}: EventCardProps) {
    return (
        <article className={cn("group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border relative", className)}>
            {/* Difficulty Badge */}
            <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-bold border border-white/20 flex items-center gap-1">
                    <span className={cn("w-2 h-2 rounded-full", difficultyColors[difficulty] || "bg-gray-400")}></span>
                    {difficulty}
                </span>
            </div>

            {/* Host Badge Overlay */}
            <div className="absolute top-4 right-4 z-10 flex items-center bg-card/90 backdrop-blur-md rounded-full pl-1 pr-3 py-1 shadow-lg border border-border/50">
                <Avatar className="w-6 h-6 mr-2">
                    <AvatarImage src={hostAvatar} alt={hostName} />
                    <AvatarFallback>{hostName[0]}</AvatarFallback>
                </Avatar>
                <span className="text-xs font-semibold text-foreground">{hostName}</span>
            </div>

            {/* Image */}
            <div className="h-48 overflow-hidden relative">
                <img
                    src={imageSrc}
                    alt={alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Gradient Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-black/60 to-transparent"></div>

                <div className="absolute bottom-3 right-3 text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-2 py-1 rounded">
                    <Users className="w-3.5 h-3.5 inline-block mr-1 align-text-bottom text-brand-primary" />
                    {spotsLabel}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-extrabold text-foreground leading-tight">{title}</h2>
                </div>

                <div className="space-y-2 mb-5">
                    <div className="flex items-center text-muted-foreground text-sm">
                        <Calendar className="w-4 h-4 text-brand-primary mr-2" />
                        <span className="font-medium">{date} • {time}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                        <MapPin className="w-4 h-4 text-brand-primary mr-2" />
                        <span className="font-medium truncate">{location}</span>
                    </div>
                </div>

                <Button
                    onClick={onJoin}
                    disabled={isWaitlist}
                    className={cn(
                        "w-full py-6 font-bold rounded-xl shadow-lg transition-all flex justify-center items-center gap-2",
                        isWaitlist
                            ? "bg-muted text-muted-foreground cursor-not-allowed border-2 border-border shadow-none"
                            : "bg-brand-primary hover:bg-brand-primary/90 text-black shadow-brand-primary/20 active:scale-[0.98]"
                    )}
                >
                    {isWaitlist ? "Lista de Espera" : "Unirme"}
                    {!isWaitlist && <ArrowRight className="w-4 h-4" />}
                </Button>
            </div>
        </article>
    );
}
