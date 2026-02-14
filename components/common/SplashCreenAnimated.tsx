"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion'; // Asegúrate de usar 'framer-motion' o 'motion/react' según tu versión
import { cn } from '@/lib/utils';

interface SplashScreenProps {
    className?: string;
    logo?: React.ReactNode;
    title?: string;
    subtitle?: string;
}

export function SplashScreenAnimated({
    className,
    logo,
    title = "Cumbre",
    subtitle = "Descubre tu camino"
}: SplashScreenProps) {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={cn(
                "fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-background text-primary antialiased",
                className
            )}
        >
            <div className="absolute inset-0 bg-topo opacity-[0.03] pointer-events-none" />

            <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-10">

                {/* Contenedor Maestro del Logo (Para controlar la posición del punto independientemente de la rotación) */}
                <div className="mb-8 relative">

                    {/* El Cuadro Rotado */}
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0, rotate: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            rotate: [45, 30, 60, 45] // Hace un pequeño vaivén infinito
                        }}
                        transition={{
                            rotate: {
                                delay: 1,
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            },
                            default: {
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                                delay: 0.2
                            }
                        }}
                        className="flex h-24 w-24 items-center justify-center rounded-3xl bg-forest-green shadow-2xl shadow-forest-green/30 backdrop-blur-sm border border-white/10"
                    >
                        {/* El Icono (Compensando la rotación del padre) */}
                        <motion.div
                            initial={{ rotate: 0, scale: 0.8 }}
                            animate={{ rotate: -45, scale: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        >
                            {logo || (
                                <Image
                                    src="/cumbre_icon.svg"
                                    alt="Logo"
                                    width={64}
                                    height={64}
                                    className="w-16 h-16 drop-shadow-md"
                                />
                            )}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Texto Animado */}
                <div className="mt-4 space-y-3 text-center">
                    <motion.h1
                        initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-5xl font-extrabold tracking-tighter text-forest-green dark:text-white"
                    >
                        {title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-xs font-bold uppercase tracking-[0.3em] text-forest-green/50 dark:text-gray-400"
                    >
                        {subtitle}
                    </motion.p>
                </div>
            </div>

            {/* Barra de progreso infinita (opcional para dar feedback de carga) */}
            <div className="absolute bottom-12 w-32 h-[2px] bg-forest-green/10 rounded-full overflow-hidden">
                <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="h-full w-full bg-forest-green"
                />
            </div>
        </motion.div>
    );
}