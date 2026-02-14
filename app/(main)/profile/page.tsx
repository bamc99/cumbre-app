"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Edit2,
    BadgeCheck,
    MapPin,
    ShieldCheck,
    ArrowRight,
    Mountain,
    Bike,
    Tent,
    Image as ImageIcon,
    Heart
} from "lucide-react";
import { cn } from "@/lib/utils";

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState("posts");

    const tabs = [
        { id: "posts", label: "Publicaciones", hasNotification: true },
        { id: "eventsCreated", label: "Eventos Creados", hasNotification: false },
        { id: "eventsAttended", label: "Eventos Asistidos", hasNotification: false },
        { id: "communities", label: "Comunidades", hasNotification: false },
    ];

    const badges = [
        { icon: Mountain, label: "Hiking", variant: "primary" },
        { icon: Bike, label: "Bici", variant: "secondary" },
        { icon: Tent, label: "Trail", variant: "secondary" },
        { icon: ImageIcon, label: "Foto", variant: "secondary" },
    ];

    const posts = [
        {
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaPKQXwpxnbaufddlRRo1XoYuKB83NBu2xQ7M8GVf1jIsc10NGkzQ9aLW_IgRJwHcWG_pkdZMQuczODpzaMVkm-67dxej1Pjl0PsrhuaGEcEhCyefv1N7jShmXSmYDezI7WVCfaCMKPPDOYyID51D_Oy6BVX2bwssBu-Vcl8ADvnb0AieEDnAWmTI1xmqyaf2Iw84teyh5e2Cu1qkbwR2tzj13qTMKEEAACMeF8SgqiqIoIlyA42Yuv_WzuMPINuyLJPpD1K6TzvyW",
            alt: "Scenic mountain view with hikers",
            likes: 124,
            span: "col-span-2 row-span-2"
        },
        {
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI74hcmt9NRn0OX_uSSHSIV2NPK9DNGza3weh5gxWWkbJZt1ePpFDjoytJlDSCoZaCT3E4B7CaI9k4gN82wsghtYGTNpgrhjPyInxU_ib09QEP5zgGLs54ts7GAprU53hTNaqO5urNS8IDfKcmqchhgjbpxmjla_SxHmLRcnnsiCqfmzdl_7rJHKwnQLjQ14tSQuSXz1qdhZVF9Q3W7h_7tUU6REZTM9c9XG0bYl3CmEKYOSdnEYFJv3AqfB0wn4jLiM4DFJoDSoK4",
            alt: "Camping tent at dusk",
            span: "col-span-1 row-span-1"
        },
        {
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzDYMQzH6il23G8gTdmteDrEtA4Azs1xHYphjAvutZTayZPOaYHQEUbVptbUHzGL1faGyVlF0ZfxBooQY43JYvjTD4HT6z8mncwAN7uK9ugRDJVILiNk9vxPPpYkdr3if9TiCRBE1_KVvNxhShQ7xOPg8kOI7kR2gsDbaynJf4_EPjigBbxzfF1BmuY_XjiZWyFFZAA2jbISlSY-WJH2F2RdTr6QY7tgTldI2bdVxRt5xwrDm7JaE2otX_q4s-0UBBOFaKpx03GQGe",
            alt: "Hiker boots on rocky terrain",
            span: "col-span-1 row-span-1"
        },
        {
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD63uwbzgZiaLMpeN5rZ6Kmv0MK26juHFJyo2m8AgmL75kubfLncImgv9-qD0I3MrXFENtphDjnh8QLRvN3wgSpO7PLmfjMtD4Gp3zZJWQ0v_MQhl2ND1wkp5n30l3Qf2JhiwbBdU4Qcl00lKx4XmN8CyXEQ5EkSkldrRiwBjYxorag-3r4QmVisGJH19bLAv_pz4QD27QqPq4BszUljgt8G3Eib8K_L5Ss5X7Eud59mjLeFb0yGfDp61oJL4jICjBs1mV0FKXjccY7",
            alt: "Green forest canopy looking up",
            span: "col-span-1 row-span-1"
        },
        {
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAouYdD-whhZdtTla5aWU0e1qfMpTfPCjziBDprj1HxLp-jRcFG-D5B-U-gMbo2QSIRgAaD4zVfneWqJk9Ad5OuZQwUqe7rRCX4agyWvSyKeu7pNZslcaTSg4OmvQgBPa7Z1GEXKE0E4aA1MapKufgQIi7jgxe1OobbrIN3GNiHRxQIm5x_hBL5VvCOvVH33XG8_kEEeijskyKAPvtMpBUBb3UMNf8w_TYTrZHy4kg8_uC_lC3MM4Bup9gWCEnqa-32RPIOSC2EiChZ",
            alt: "Hiker selfie on peak",
            span: "col-span-1 row-span-1"
        },
        {
            src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDigHrBUflaZ-loMUTv1YqWM_m7a79fvBV090AAWTxopgH6NbPssVkXE-lzxgABrAIdozyfljso3VCYvS-AjIyBc3EM0dk0VbfcG0YwqMEb9ZCV8_8XJXX4N-_HUprPUMJlWfFgGE7pujHeshczqbH2Sf2FbGtS8DSdQCh0599wx3bFD9dYu65L_c6s1HkZd_evQ4vRxnqWxJfeRjdkL1CYnc4x6ZlCJ7_rCbHl_fjyj2ngV6yPBunO8aWc8C-eBWCPjZW_HQ72kf_U",
            alt: "Group of hikers celebrating",
            span: "col-span-2 row-span-1",
            isEvent: true
        }
    ];

    return (
        <div className="px-6 flex flex-col items-center text-center pb-24 pt-8 min-h-screen bg-background text-foreground">
            {/* Profile Header */}
            <div className="relative mb-4 group">
                <div className="w-28 h-28 rounded-full p-1 bg-linear-to-tr from-brand-primary to-green-600">
                    <Avatar className="w-full h-full border-4 border-background bg-gray-200">
                        <AvatarImage
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdci5u_BYLd7Jutra8P9Iv4d6_WAnBK4VdTS7SAMJyIPfPDzqw1FzA1OTWpYFIvToNpLRYVbcThmQQct6nJGThkSv3Tthf-JhvjXrZAQHNbo2XHuvAxLCO-EMzMIShAB7dJl0XADwz_8B0t_y1zhZjXOnLCU9e7h6l1riA6M0PKfRMKEdYuC9xWdEUtnnk7wRHH0v1xyAAb7uXtJrnZ9nO99NG7pKkie0h-leWiizzrPBaQqICnP-PBJMDON9W_f5JXQS_DsJjczbg"
                            alt="Woman hiker portrait smiling"
                            className="object-cover"
                        />
                        <AvatarFallback>AG</AvatarFallback>
                    </Avatar>
                </div>
                <Button
                    variant="default"
                    size="icon"
                    className="absolute bottom-1 right-1 rounded-full shadow-lg hover:scale-105 transition-transform bg-brand-primary hover:bg-brand-primary/90 text-background h-8 w-8"
                >
                    <Edit2 className="h-4 w-4" />
                </Button>
            </div>

            {/* Name & Badge */}
            <div className="flex items-center gap-1.5 mb-1">
                <h2 className="text-2xl font-bold text-foreground">Alejandra Guzmán</h2>
                <BadgeCheck className="text-brand-primary h-5 w-5 fill-current" />
            </div>

            {/* Location */}
            <div className="flex items-center gap-1 mb-4 text-muted-foreground text-sm font-medium">
                <MapPin className="h-4 w-4" />
                <span>Monterrey, Nuevo León</span>
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 mb-5 w-full max-w-xs border-y border-border py-3">
                <div className="flex flex-col items-center">
                    <span className="font-bold text-lg leading-tight">142</span>
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Rutas</span>
                </div>
                <div className="flex flex-col items-center border-l border-border pl-8">
                    <span className="font-bold text-lg leading-tight">8.5k</span>
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Seguidores</span>
                </div>
                <div className="flex flex-col items-center border-l border-border pl-8">
                    <span className="font-bold text-lg leading-tight">24</span>
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Eventos</span>
                </div>
            </div>

            {/* Bio */}
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
                Amante de la montaña 🏔️ y los atardeceres. Buscando nuevas rutas en Chipinque y haciendo comunidad. 🌿
            </p>

            {/* Verification Card */}
            <div className="w-full max-w-xs mb-6">
                <div className="bg-card rounded-xl p-4 shadow-sm border border-border flex items-center gap-4 relative overflow-hidden group hover:border-brand-primary/30 transition-colors">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-brand-primary/10 rounded-full -mr-8 -mt-8 pointer-events-none"></div>
                    <div className="shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                        <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div className="text-left flex-1 z-10">
                        <h3 className="font-bold text-sm text-foreground mb-0.5">Verificación de Identidad</h3>
                        <p className="text-[10px] text-muted-foreground leading-tight mb-2">
                            Verifica tu identidad para mayor seguridad en la comunidad.
                        </p>
                        <Button variant="link" className="p-0 h-auto text-xs font-semibold text-brand-primary hover:no-underline flex items-center gap-0.5">
                            Verificar ahora <ArrowRight className="h-3 w-3" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Interests/Badges - Scrollable */}
            <div className="w-full overflow-x-auto no-scrollbar mb-8">
                <div className="flex gap-3 px-1 justify-center min-w-max">
                    {badges.map((badge, index) => (
                        <div
                            key={index}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 shadow-sm transition-colors cursor-default",
                                badge.variant === "primary"
                                    ? "bg-brand-primary text-background shadow-brand-primary/30"
                                    : "bg-card border border-border text-muted-foreground hover:bg-accent"
                            )}
                        >
                            <badge.icon className="h-3.5 w-3.5" />
                            {badge.label}
                        </div>
                    ))}
                </div>
            </div>

            {/* Content Tabs */}
            <div className="w-full bg-card rounded-t-[2rem] shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)] min-h-[500px] relative dark:shadow-none dark:border-t dark:border-border">
                <div className="flex overflow-x-auto no-scrollbar border-b border-border px-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "shrink-0 px-4 py-4 text-sm font-medium transition-colors relative whitespace-nowrap",
                                activeTab === tab.id
                                    ? "border-b-2 border-brand-primary text-foreground font-bold"
                                    : "text-muted-foreground hover:text-foreground border-b-2 border-transparent"
                            )}
                        >
                            {tab.label}
                            {tab.hasNotification && (
                                <span className={cn(
                                    "absolute top-3 right-2 w-1.5 h-1.5 rounded-full bg-brand-primary",
                                    activeTab !== tab.id && "animate-pulse" // Only pulse if specific condition or always? The original had animate-pulse
                                )}></span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="p-4">
                    {activeTab === "posts" && (
                        <div className="grid grid-cols-3 gap-1.5">
                            {posts.map((post, index) => (
                                <div key={index} className={cn("relative group overflow-hidden rounded-xl bg-muted aspect-square", post.span)}>
                                    <img
                                        src={post.src}
                                        alt={post.alt}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {post.likes && (
                                        <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/60 to-transparent p-3 flex justify-between items-end">
                                            <div className="flex items-center gap-1 text-white/90 text-xs font-medium">
                                                <Heart className="h-3.5 w-3.5 fill-current" /> {post.likes}
                                            </div>
                                        </div>
                                    )}
                                    {post.isEvent && (
                                        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-bold uppercase tracking-wider">
                                            Evento
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                    {activeTab !== "posts" && (
                        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                            <p>No external modules found for {activeTab}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;