"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Heart,
    MessageCircle,
    Send,
    Bookmark,
    MoreHorizontal,
    MapPin
} from "lucide-react";

interface EventPromoCardProps {
    organizerName: string;
    organizerAvatar: string;
    imageSrc: string;
    alt: string;
    eventName: string;
    eventDate: string;
    eventLocation: string;
    description: string;
    onRegister?: () => void;
    className?: string;
}

export function EventPromoCard({
    organizerName,
    organizerAvatar,
    imageSrc,
    alt,
    eventName,
    eventDate,
    eventLocation,
    description,
    onRegister,
    className
}: EventPromoCardProps) {
    return (
        <article className={cn("bg-card sm:rounded-2xl border-b sm:border border-border pb-4 shadow-sm relative overflow-hidden", className)}>
            {/* Featured Badge */}
            <div className="absolute top-0 right-0 z-10">
                <div className="bg-brand-primary text-black text-xs font-bold px-3 py-1 rounded-bl-xl shadow-sm">
                    EVENTO
                </div>
            </div>

            {/* Card Header */}
            <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 ring-2 ring-brand-primary">
                        <AvatarImage src={organizerAvatar} alt={organizerName} className="object-cover" />
                        <AvatarFallback>{organizerName[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="text-sm font-bold text-foreground">{organizerName}</h3>
                        <p className="text-xs text-muted-foreground">Patrocinado</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="h-5 w-5" />
                </Button>
            </div>

            {/* Card Image with Overlay */}
            <div className="w-full aspect-4/5 sm:aspect-video bg-muted relative">
                <img
                    src={imageSrc}
                    alt={alt}
                    className="w-full h-full object-cover"
                />

                <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-sm text-white p-3 rounded-xl flex items-center justify-between border border-white/10">
                        <div>
                            <p className="text-xs text-gray-300 uppercase font-semibold">Próximo Evento</p>
                            <p className="font-bold text-brand-primary">{eventDate}</p>
                        </div>
                        <Button
                            onClick={onRegister}
                            className="bg-brand-primary text-black font-bold text-xs px-4 py-2 rounded-lg hover:bg-green-400 transition-colors h-auto"
                        >
                            Inscribirse
                        </Button>
                    </div>
                </div>
            </div>

            {/* Card Actions */}
            <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="group text-foreground hover:text-red-500 hover:bg-transparent p-0 h-auto w-auto">
                        <Heart className="w-7 h-7 group-hover:scale-110 transition-transform" />
                    </Button>
                    <Button variant="ghost" size="icon" className="group text-foreground hover:text-brand-primary hover:bg-transparent p-0 h-auto w-auto">
                        <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
                    </Button>
                    <Button variant="ghost" size="icon" className="group text-foreground hover:text-brand-primary hover:bg-transparent p-0 h-auto w-auto">
                        <Send className="w-7 h-7 group-hover:scale-110 transition-transform -rotate-45" />
                    </Button>
                </div>
                <Button variant="ghost" size="icon" className="text-foreground hover:text-brand-primary hover:bg-transparent p-0 h-auto w-auto">
                    <Bookmark className="w-7 h-7" />
                </Button>
            </div>

            {/* Card Info */}
            <div className="px-4 space-y-2">
                <div>
                    <h2 className="text-lg font-bold text-foreground leading-tight">{eventName}</h2>
                    <div className="flex flex-wrap gap-y-1 gap-x-3 mt-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <MapPin className="text-brand-primary w-4 h-4" />
                            <span>{eventLocation}</span>
                        </div>
                    </div>
                </div>

                <div className="text-sm text-foreground/80 line-clamp-2 leading-relaxed">
                    <span className="font-bold text-foreground mr-1">{organizerName}</span>
                    {description}
                </div>
            </div>
        </article>
    );
}
