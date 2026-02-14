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
    MapPin,
    Calendar,
    Map,
    ArrowUpRight
} from "lucide-react";

interface PostCardProps {
    username: string;
    userAvatar: string;
    timeAgo: string;
    imageSrc: string;
    alt: string;
    likesCount: number;
    caption: string;
    location?: string;
    date?: string;
    routeLink?: {
        title: string;
        subtitle: string;
        url: string;
    };
    commentCount?: number;
    className?: string;
}

export function PostCard({
    username,
    userAvatar,
    timeAgo,
    imageSrc,
    alt,
    likesCount,
    caption,
    location,
    date,
    routeLink,
    commentCount,
    className
}: PostCardProps) {
    return (
        <article className={cn("bg-card sm:rounded-2xl border-b sm:border border-border pb-4 shadow-sm", className)}>
            {/* Card Header */}
            <div className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 ring-2 ring-brand-primary/20">
                        <AvatarImage src={userAvatar} alt={username} className="object-cover" />
                        <AvatarFallback>{username[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="text-sm font-bold text-foreground">{username}</h3>
                        <p className="text-xs text-muted-foreground">{timeAgo}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="h-5 w-5" />
                </Button>
            </div>

            {/* Card Image */}
            <div className="w-full aspect-4/5 sm:aspect-square bg-muted relative group overflow-hidden">
                <img
                    src={imageSrc}
                    alt={alt}
                    className="w-full h-full object-cover"
                />
                {/* Like Animation Overlay Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <Heart className="text-white w-20 h-20 fill-white drop-shadow-lg opacity-50" />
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
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-foreground">{likesCount.toLocaleString()} Me gusta</span>
                </div>

                <div>
                    <h2 className="text-lg font-bold text-foreground leading-tight">{location || "Post Title Placeholder"}</h2>
                    {(location || date) && (
                        <div className="flex flex-wrap gap-y-1 gap-x-3 mt-1 text-sm text-muted-foreground">
                            {location && (
                                <div className="flex items-center gap-1">
                                    <MapPin className="text-brand-primary w-4 h-4" />
                                    <span>{location}</span>
                                </div>
                            )}
                            {date && (
                                <div className="flex items-center gap-1">
                                    <Calendar className="text-brand-primary w-4 h-4" />
                                    <span>{date}</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="text-sm text-foreground/80 line-clamp-2 leading-relaxed">
                    <span className="font-bold text-foreground mr-1">{username}</span>
                    {caption}
                </div>

                <button className="text-muted-foreground text-xs mt-1 hover:text-foreground">Ver más</button>

                {/* Route Link */}
                {routeLink && (
                    <a
                        href={routeLink.url}
                        className="mt-3 flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-brand-primary/10 border border-transparent hover:border-brand-primary/30 group transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div className="bg-brand-primary/20 p-2 rounded-lg text-brand-primary">
                                <Map className="w-5 h-5" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{routeLink.subtitle}</span>
                                <span className="text-sm font-bold text-foreground group-hover:text-brand-primary transition-colors">{routeLink.title}</span>
                            </div>
                        </div>
                        <ArrowUpRight className="text-muted-foreground group-hover:text-brand-primary w-5 h-5" />
                    </a>
                )}

                {commentCount && (
                    <button className="text-muted-foreground text-sm mt-2 hover:text-foreground">
                        Ver los {commentCount} comentarios
                    </button>
                )}
            </div>
        </article>
    );
}
