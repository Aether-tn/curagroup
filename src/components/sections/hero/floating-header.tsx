
"use client";

import { useState } from "react";
import Image from "next/image";
import {
    LayoutGroup,
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
} from "motion/react";

import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { assetPath } from "@/lib/asset-path";
import { cn } from "@/lib/utils";
import { NavigationMenu } from "./navigation-menu";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNavigation } from "./mobile-navigation";

export function FloatingHeader() {
    const { scrollY } = useScroll();
    const shouldReduceMotion = useReducedMotion();
    const reduceMotion = shouldReduceMotion ?? false;

    const [isVisible, setIsVisible] = useState(true);
    const [isCompact, setIsCompact] = useState(false);

    useMotionValueEvent(scrollY, "change", (current) => {
        const previous = scrollY.getPrevious() ?? 0;
        const difference = current - previous;

        setIsCompact(current > 80);

        if (current < 20) {
            setIsVisible(true);
            return;
        }

        if (Math.abs(difference) < 5) return;

        setIsVisible(difference < 0);
    });

    return (
        <motion.header
            layoutRoot
            initial={{ opacity: 0, y: reduceMotion ? 0 : -24 }}
            animate={{
                opacity: isVisible ? 1 : 0,
                y: isVisible ? 0 : reduceMotion ? 0 : -100,
            }}
            transition={{
                duration: reduceMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
                "fixed inset-x-0 top-0 z-[100] pt-5",
                "[@media(min-width:768px)_and_(max-height:800px)]:pt-3",
                isCompact &&
                    "bg-brand-dark/90 pb-4 shadow-[0_10px_30px_rgb(0_0_0_/_18%)] backdrop-blur-xl",
            )}
            style={{ pointerEvents: isVisible ? "auto" : "none" }}
        >
            <Container>
                <LayoutGroup id="cura-header">
                    <motion.div
                        layout
                        animate={{ scale: isCompact ? 0.97 : 1 }}
                        transition={{
                            layout: {
                                type: "spring",
                                stiffness: 180,
                                damping: 24,
                            },
                            scale: {
                                duration: reduceMotion ? 0 : 0.35,
                                ease: "easeOut",
                            },
                        }}
                        className="
                            flex items-center justify-between gap-4
                            lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
                            [@media(min-width:768px)_and_(max-height:800px)]:gap-3
                        "
                    >
                        {/* Brand */}
                        <motion.div
                            layout
                            className="shrink-0 justify-self-start"
                        >
                            <Link
                                href="/"
                                aria-label="CURA Group - Home"
                                className="block cursor-pointer"
                            >
                                <Image
                                    src={assetPath("/cura-logo-creme.webp")}
                                    alt="CURA Group"
                                    width={160}
                                    height={60}
                                    preload
                                    fetchPriority="high"
                                    className="
                                        h-auto w-[115px] object-contain
                                        lg:w-[135px]
                                        [@media(min-width:768px)_and_(max-height:800px)]:w-[110px]
                                    "
                                />
                            </Link>
                        </motion.div>

                        {/* Desktop navigation */}
                        <motion.div
                            layout
                            className="hidden justify-self-center lg:block"
                        >
                            <NavigationMenu />
                        </motion.div>

                        {/* Desktop language selector */}
                        <motion.div
                            layout
                            className="hidden justify-self-end lg:block"
                        >
                            <LanguageSwitcher />
                        </motion.div>

                        {/* Mobile navigation */}
                        <div className="lg:hidden">
                            <MobileNavigation />
                        </div>
                    </motion.div>
                </LayoutGroup>
            </Container>
        </motion.header>
    );
}
