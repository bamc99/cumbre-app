import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
    className?: string;
    logo?: React.ReactNode;
    title?: string;
    subtitle?: string;
}

export function SplashScreen({
    className,
    logo,
    title = "Cumbre",
    subtitle = "Descubre tu camino"
}: SplashScreenProps) {
    return (
        <div className={cn("fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-background text-primary antialiased", className)}>
            {/* Content Layer */}
            <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-10">
                <div className="mb-6 relative">
                    {/* Logo Container */}
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-forest-green rotate-45 shadow-xl shadow-forest-green/20 backdrop-blur-sm">
                        <div className="-rotate-45">
                            {logo || (
                                <Image
                                    src="/cumbre_icon.svg"
                                    alt="Logo"
                                    width={64}
                                    height={64}
                                    className="w-16 h-16"
                                />
                            )}
                        </div>
                    </div>
                    {/* Decorative Dot */}
                    <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-forest-green shadow-lg border-2 border-background"></div>
                </div>

                <div className="mt-4 space-y-2 text-center">
                    <h1 className="text-5xl font-extrabold tracking-tighter text-forest-green">
                        {title}
                    </h1>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-forest-green/60">
                        {subtitle}
                    </p>
                </div>
            </div>
        </div>
    );
}
