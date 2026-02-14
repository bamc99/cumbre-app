"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CommunityCardProps {
    title: string;
    description: string;
    state: string;
    eventCount: number;
    members: string[]; // Array of avatar URLs
    memberCount: string; // e.g., "+2,840"
    imageSrc: string;
    alt: string;
    activeText?: string;
    onJoin?: () => void;
    className?: string;
}

export function CommunityCard({
    title,
    description,
    state,
    eventCount,
    members,
    memberCount,
    imageSrc,
    alt,
    onJoin,
    className
}: CommunityCardProps) {
    return (
        <div className={cn("bg-card rounded-xl shadow-sm border border-border overflow-hidden flex flex-col hover:border-brand-primary/30 transition-colors", className)}>
            <div className="h-32 w-full relative">
                <img
                    src={imageSrc}
                    alt={alt}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-md text-xs font-bold px-2 py-1 rounded text-foreground uppercase tracking-wider shadow-sm">
                    {state}
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-lg font-bold text-foreground">{title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{description}</p>
                    </div>
                    <div className="bg-brand-primary/10 rounded-lg px-2 py-1 text-center min-w-[60px]">
                        <span className="block text-xs font-bold text-brand-primary">{eventCount}</span>
                        <span className="block text-[10px] text-brand-primary uppercase">Eventos</span>
                    </div>
                </div>

                <div className="flex items-center gap-4 py-3 border-t border-dashed border-border mt-2">
                    <div className="flex -space-x-2">
                        {members.slice(0, 3).map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={`Member ${i + 1}`}
                                className="w-6 h-6 rounded-full border-2 border-background object-cover"
                            />
                        ))}
                        {members.length > 3 && (
                            <div className="w-6 h-6 rounded-full border-2 border-background bg-muted flex items-center justify-center text-[8px] font-bold text-muted-foreground">
                                99+
                            </div>
                        )}
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">
                        {memberCount} miembros
                    </div>
                </div>

                <Button
                    onClick={onJoin}
                    className="w-full mt-1 bg-muted hover:bg-brand-primary hover:text-white text-foreground font-bold group transition-all duration-300"
                    variant="ghost"
                >
                    Unirme
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
            </div>
        </div>
    );
}
