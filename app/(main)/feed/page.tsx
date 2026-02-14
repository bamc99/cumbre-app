"use client";

import { FeaturedCard } from "@/components/feed/FeaturedCard";
import { CommunityCard } from "@/components/feed/CommunityCard";
import { Button } from "@/components/ui/button";
import { LayoutGrid, List } from "lucide-react";

const FeedPage = () => {
    const featuredItems = [
        {
            title: "Hikers Nuevo León",
            location: "Monterrey",
            members: "3.2k",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm7vQYX1t2dXFt4PqdLitEvGDnIcWnGKK9YUmCukotmT5OBxoX7eSA8dcQkj2m_43cHPUHrOexLVsRQ8-L5t0KBxf1cdvgxfZMcVGZJKoc6_R5-0rfmRD6iJwHGZ3a9tKk5UwYCFhoK3GuoMwDZaufYlhT0GKK_5ljj9etaPXwIlbNXpTHsoA-svBmsg-7okxLspgweL7wQ7AcRlWVLPBD27SZunuTs-uhXQftYfDD98Tc0i7oCmrvIQ3Ju3AdrYxWtXkk6OpM6nmQ",
            alt: "Mountain landscape of Nuevo Leon",
            isActive: true
        },
        {
            title: "Edomex Aventuras",
            location: "Toluca",
            members: "1.5k",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuAC5XHThM_KjgXAilzddZw5x34G0Z7J9tp6Yp33NR443PVHauukMb3hc1WyGPFzJsbFkT1paD4NGOtVTD-Li_W4S_4NWmxh9zdcGyAsd-VBROjCYm1cmyDd2_qy7yLq5Ebe7txCtaM1uZx85gzhr964F10K2gbPNLgyyCDO9qO1beKkujok9iTtWLl1fRRCMnw5vf2jqEL75usJHKEeXdUZBwm1fRbEdY5b_HdGnJHzEiWXwPSqLNo1_FJAX7rx3XPDQdECPWohsdXT",
            alt: "Forest landscape Estado de Mexico",
            isActive: false
        }
    ];

    const communityItems = [
        {
            title: "Senderismo GDL",
            description: "Explorando la Barranca de Huentitán y alrededores.",
            state: "Jalisco",
            eventCount: 4,
            members: [
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCsNoyeKpzgVkl-oPmR1gwRpE-5fTv4nyGhih42Lsc-f_LB7snF7wlhyM1jsvhHCHftvE1aQFuwfa1GkYYQSFfek3VMMgyx-RvSTYIsgr4o0UQNG6YnwZVs9hwUq6h2ONKrMBDqAxHVTRciA_Y8SVFN0SJzcnyDasLz0-EP-MZiCIc-_KJIkPJcVVj5YqUjnLlcgbKQA0PrZdPgsOJepSkaUbrfDx9u-TJdECEFmy8xdfDMtBx2u7XZYCg0XdHXMGrWM1Lhr11Nd6aW",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDEgHctPt4cBRh6ynL6AFq9kJ9xD7mtPaRUloRzV8L6eMFTC0TAGvNhWfwYU7WNhF4Vy8PoWu8KN6vZQ_dUfVPDxucrArT3oZ30yrFiHFw67ZOzJVDYUixuMqwVjrmVdw_x7NDDTHOGBaysPgtjM6WtcPwd7LSWT4u3YyNxLa5RMt1ljdP2jrgKjMwQxBE5w67RLh67_QF66l0QNWyvB8-2lkaYgKL7l_TNcdsQtcEmZj4QVzzHDf5d5a40fF7Xac_veGJWq4CiPB1V",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCeyIOXyWM4ogzJHXrXA5ooFMwRup3lag77XXGZ-nYVYLuAi9GL0_jE2GVxhbts0GHd8Ac8F4y7gW8qnSg02UEZS8PoIbwv5XAI3rq25u2d5RHmbyCq6gcYzvbsUfNPnwzj3DL4eA_uvhofJIKFfedM6NfhprnOBfvYvnJExnH9IIW-Z4QsSCPv20BK4wCpLrk3n3ShiLioQ7PTDOlF43sAq1DiZ-0FRbnIrQag9gWgUTX8aumoTjlVsNvem86zFhx-s-tGEOKiNZcI"
            ],
            memberCount: "+2,840",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9pAQbH-HlpgNqu7nTyB4_1DZTVSRTTpczuVQ_9BdILNcDm08Qdoo4VWbKk91bd9y7Spa5vQe2krI2Mj4yWDEjt6nc-NDytuiBYsER1sOw7EzAzy_aTPW4KHYwgrPWv2szxInIU7bFG11mXCYgw58Zpj2uYRf5yYP491HNW2YjHEyX-N1VhHDKj-Xb5yWSZo487isuYWzb4415l7BM00CcPmxqdGvQ4mG1ts-kMOrlqvkZRSk-xdbR1hpaGgvI7QDYTXzMqH-z7pPW",
            alt: "Agave fields landscape Jalisco"
        },
        {
            title: "Ruta del Vino Hikers",
            description: "Caminatas, viñedos y vistas al mar.",
            state: "Baja California",
            eventCount: 2,
            members: [
                "https://lh3.googleusercontent.com/aida-public/AB6AXuA6TJQPMt75gF0lRPhRzI7gddmi-uwDR3B3NhQOWbwA9hDYjxlh3B7f9aqoVWKdXv23IoK5kazMwnHifeqYrDOnTIWsjIxRlY_OPc9D4GdBogEB4T7-iz9nRtGmSAJwhnxCsGZkkzC56sxzOy4Tt13RyV8r0_f3rM5-M0iqKwA293L3AIPM_4nTy8klHLUmjJqVAluDnb1vdfRZAZgv2f-h0dUPsKtH04enTsNuRLOtXxavnS7riseu8Z0NB1F9mzJlmZjqflrHxC1y",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuBhktoy7_khrxNMGpFGyCdNq6AlztwdmpJfEQAH_t3IwB-PJyT0xYfsAl9PeYLGxsIRbJHu8G_tWyyXtDz0Mk2ZB9xU10xRbHafg4_mV4cCbGiozeRsmnpcNcrMZeUNJDzPAyNZI--2v-E-OlTCgKbuAbnhVBmUhTXpBUZXFQHReSthc548metgXm0YuQ1meGz13UaYI3sETb1F09TVbTO-R7xlKL5OZ5HGkiCEPptwtUiYw-6iPuWqNXGAeh015x67C__nl9Z0vam3"
            ],
            memberCount: "+1,105",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6gSMDT4Y2vhI5qS6PVYvfiM-ZjgW4lQBbTHsKA5LJj41eBEmelckCAHTzThodf9cHekWs5dFoE5yD018c6TlhVNRG7BxDyTRaD4Vad7zR6q8nopdOgbSES0NjEUwOKSDmSwvYEXKXdd_exikaZ2ztw6-7ztu8UOouSqfCY_QJXXCjPMgsswhz7CZIm9I5JXHwFjMbZ-4llmVVsjf7khMRE86Yp_h6Xkdo8Sern1n7BPBERBfukTyRIK0jjGmrei4VFGEtTvtKFClg",
            alt: "Desert landscape Baja California"
        },
        {
            title: "Volcanes de México",
            description: "Alta montaña, Iztaccíhuatl y Malinche.",
            state: "Puebla",
            eventCount: 0,
            members: [
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCl2vm82wFLS7J5bprEdXLh1vyX7SxqdAG8Qg_QOQl8ex7kVbg3pKhpi9M_PLFKVwCU5YytQEnRoBGflo_-0Y8L3uXqUqGcACSuhcGXHsPUOm8hQRrKJSa-hVzGief_rYwD3mRgZ4KyiYydk1KvhxvmwIdAUqSn6AKqdG5c7osYtkt5QaJxGKT8pXUZsg3lwxZrwxcSuvEhc20PXM224Fc5k0fBqyRWNb_Ay7yFxo4ecFAJvZnwlLxdfab9aMGJbTMReTAVZOxQAKmA"
            ],
            memberCount: "+450",
            imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1G1okYJ9owEo2H-n5klnf2PIr0gV73aGT_4DXu9KbVgT6kJ6CXqWN0k2LfNb001iUy32numjHXs-QHZQBYeCY8SIOKfSf3sUyoLb9Ap3mNWEtX70IqOkGJlFWdTynHZ9T0TvcnGHLU4d8VeLfoslePFggQArelxNJuUaxPIch_QXvFBVEunhCQONQ_mGyUVvTop3vjwMRsGI-kbK_z9Vt2tluBqbF6zhHayxay8tbq7TTleDTI7sbVgHPvCjDeDeiOe8ibZ722aKp",
            alt: "Volcano Popocatepetl landscape Puebla"
        }
    ];

    return (
        <main className="px-6 py-6 space-y-8 pb-24">
            {/* Section: Near You (Horizontal Scroll) */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-foreground">Cerca de ti</h2>
                    <Button variant="link" className="text-xs font-semibold text-brand-primary hover:text-green-500 h-auto p-0">Ver todo</Button>
                </div>
                <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6 snap-x">
                    {featuredItems.map((item, index) => (
                        <FeaturedCard key={index} {...item} />
                    ))}
                </div>
            </section>

            {/* Section: Explore by State (Vertical List) */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-foreground">Explorar por Estado</h2>
                    <div className="flex gap-2">
                        <Button size="icon" variant="ghost" className="p-1 rounded bg-muted hover:bg-accent h-8 w-8">
                            <LayoutGrid className="text-muted-foreground w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="p-1 rounded bg-brand-primary/20 text-brand-primary h-8 w-8 hover:bg-brand-primary/30">
                            <List className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
                <div className="space-y-4">
                    {communityItems.map((item, index) => (
                        <CommunityCard key={index} {...item} />
                    ))}
                </div>
            </section>
        </main>
    );
}

export default FeedPage;