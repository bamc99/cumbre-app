"use client";

import { motion, AnimatePresence } from "motion/react";
import type { Variants } from "motion/react";
import { X, ChevronRight, ImagePlus, CalendarDays, Users } from "lucide-react";

interface CreateMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

/* ---------- Animation Config ---------- */

const ANIMATION_SPEED = {
    sheetStiffness: 260,   // ↑ más alto = más rápido
    sheetDamping: 30,      // ↓ más bajo = más rápido
    stagger: 0.06,         // ↓ botones aparecen más rápido
    backdropDuration: 0.12 // ↓ fondo aparece más rápido
};

/* ---------- Variants ---------- */
const sheetVariants: Variants = {
    hidden: { y: "100%", opacity: 0 },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.28,          // 👈 controla velocidad real
            ease: [0.22, 1, 0.36, 1], // 👈 curva tipo iOS
            staggerChildren: 0.04,
        },
    },
    exit: {
        y: "100%",
        opacity: 0,
        transition: {
            duration: 0.2,
            ease: "easeIn",
        },
    },
};


const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

/* ---------- Component ---------- */

export function CreateMenu({ isOpen, onClose }: CreateMenuProps) {
    return (
        <AnimatePresence mode="sync" initial={false}>
            {isOpen && (
                <div className="fixed inset-0 z-60 flex flex-col justify-end">

                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: ANIMATION_SPEED.backdropDuration }}
                        onClick={onClose}
                        style={{ willChange: "opacity" }}
                    />

                    {/* Sheet */}
                    <motion.div
                        key="sheet"
                        variants={sheetVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="relative z-10 w-full max-w-md mx-auto px-4 pb-8 flex flex-col items-center"
                        style={{ willChange: "transform" }}
                    >
                        {/* Header */}
                        <motion.div variants={itemVariants} className="mb-8 text-center text-white">
                            <h2 className="text-3xl font-extrabold mb-2 drop-shadow-md">
                                ¿Qué quieres crear hoy?
                            </h2>
                            <p className="text-white/80 font-medium text-sm">
                                Comparte tu aventura con la comunidad
                            </p>
                        </motion.div>

                        {/* Buttons */}
                        <div className="w-full space-y-4 mb-10">
                            {[
                                { title: "Crear comunidad", desc: "Inicia un grupo para tu zona", Icon: Users },
                                { title: "Crear evento", desc: "Organiza una salida o ruta", Icon: CalendarDays },
                                { title: "Crear publicación", desc: "Sube fotos de tu última caminata", Icon: ImagePlus },
                            ].map(({ title, desc, Icon }) => (
                                <motion.button
                                    key={title}
                                    variants={itemVariants}
                                    style={{ willChange: "transform" }}
                                    className="
                    w-full bg-card hover:bg-accent active:scale-[0.98]
                    transition-colors duration-200
                    p-4 rounded-xl flex items-center gap-5
                    shadow-lg border border-transparent
                    hover:border-brand-primary/20
                  "
                                >
                                    <div className="shrink-0 w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                                        <Icon className="w-8 h-8" />
                                    </div>

                                    <div className="flex-1 text-left">
                                        <h3 className="text-lg font-bold text-foreground">{title}</h3>
                                        <p className="text-sm text-muted-foreground">{desc}</p>
                                    </div>

                                    <ChevronRight className="text-muted-foreground w-6 h-6" />
                                </motion.button>
                            ))}
                        </div>

                        {/* Close */}
                        <motion.button
                            variants={itemVariants}
                            onClick={onClose}
                            className="bg-card text-foreground rounded-full p-4 shadow-xl hover:bg-accent"
                            whileHover={{ rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            aria-label="Cerrar menú"
                        >
                            <X className="w-8 h-8" />
                        </motion.button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
