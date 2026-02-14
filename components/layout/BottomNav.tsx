"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Plus, FlameKindling, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CreateMenu } from "@/components/layout/CreateMenu";

export function BottomNav() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <CreateMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

            <nav className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border z-50">
                <div className="flex justify-around items-center h-16 max-w-md mx-auto relative">
                    <Button
                        size={"icon"}
                        variant={"ghost"}
                        className={pathname === "/communities" ? "text-brand-primary" : "text-muted-foreground"}
                        asChild
                    >
                        <Link href="/communities">
                            <Home />
                        </Link>
                    </Button>

                    <Button
                        size={"icon"}
                        variant={"ghost"}
                        className={pathname === "/feed" ? "text-brand-primary" : "text-muted-foreground"}
                        asChild
                    >
                        <Link href="/feed">
                            <FlameKindling />
                        </Link>
                    </Button>

                    <div className="relative -top-6">
                        <Button
                            variant="default"
                            size="icon"
                            className="h-14 w-14 rounded-full bg-brand-primary hover:bg-brand-primary/90 shadow-lg shadow-brand-primary/30 transition-transform active:scale-95"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Plus className="h-8 w-8 text-black" />
                        </Button>
                    </div>

                    <Button
                        size={"icon"}
                        variant={"ghost"}
                        className={pathname === "/events" ? "text-brand-primary" : "text-muted-foreground"}
                        asChild
                    >
                        <Link href="/events">
                            <CalendarDays />
                        </Link>
                    </Button>

                    <Button size={"icon"} variant={"ghost"} asChild>
                        <Link href="/profile">
                            <Avatar className={pathname === "/profile" ? "ring-2 ring-brand-primary ring-offset-2" : "grayscale"}>
                                <AvatarImage
                                    src="https://github.com/shadcn.png"
                                    alt="@shadcn"
                                />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                        </Link>
                    </Button>
                </div>
            </nav>
        </>
    );
}