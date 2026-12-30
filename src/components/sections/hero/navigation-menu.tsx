
"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { navigationItems } from "@/data/navigation";

export function NavigationMenu() {
    const t = useTranslations("Navigation");
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    return (
        <LayoutGroup id="cura-navigation" >
            <motion.nav
                aria-label="Main navigation"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                }}
                onMouseLeave={() => setHoveredItem(null)}
                className="hidden w-fit items-center gap-0 rounded-full border border-white/20 bg-white/10 px-1 py-1 shadow-lg backdrop-blur-xl lg:flex"
            >
                {navigationItems.map((item) => (
                    <motion.div
                        key={item.key}
                        className="relative"
                        onHoverStart={() => setHoveredItem(item.key)}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                        {hoveredItem === item.key && (
                            <motion.span
                                layoutId="cura-navigation-indicator"
                                className="absolute inset-0 rounded-full border border-emerald-300/20 bg-emerald-500/20"
                                transition={{
                                    type: "spring",
                                    stiffness: 350,
                                    damping: 30,
                                    mass: 0.7,
                                }}
                            />
                        )}

                        <Link
                            href={item.href}
                            className="relative z-10 block cursor-pointer whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-small text-white/90 transition-colors duration-200 hover:text-emerald-200"
                        >
                            {t(item.key)}
                        </Link>
                    </motion.div>
                ))}
            </motion.nav>
        </LayoutGroup>
    );
}
