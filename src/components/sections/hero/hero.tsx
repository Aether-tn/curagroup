"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Phone } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { assetPath } from "@/lib/asset-path";
import { FloatingHeader } from "./floating-header";

export function Hero() {
    const t = useTranslations("Hero");
    const locale = useLocale();
    const isArabic = locale === "ar";
    const shouldReduceMotion = useReducedMotion();
    const reduceMotion = shouldReduceMotion ?? false;

    const trustItems = [
        t("trust.trained"),
        t("trust.tracking"),
        t("trust.response"),
    ];

    const titleContainer = {
        visible: {
            transition: {
                staggerChildren: reduceMotion ? 0 : 0.12,
                delayChildren: reduceMotion ? 0 : 0.2,
            },
        },
    };

    const titleItem = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 35,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: reduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };
    return (
        <section
            dir={isArabic ? "rtl" : "ltr"}
            className="relative isolate min-h-[100svh] overflow-hidden bg-brand-dark"
        >
            {/* Background image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={assetPath("/hero-desktop-bg.svg")}
                    alt="Villa avec piscine et jardin"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
            </div>

            {/* Background overlays */}
            <div className="absolute inset-0 z-[1] bg-black/15" />

            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-brand-dark via-brand-dark/35 to-transparent" />

            <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/35 via-transparent to-transparent" />

            {/* Decorative CURA typography */}
            <div className="pointer-events-none absolute inset-x-0 top-[12%] z-[2] overflow-hidden opacity-35 md:opacity-55">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: reduceMotion ? 0 : 180,
                    }}
                    animate={{ opacity: 0.55, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 1.5,
                        delay: reduceMotion ? 0 : 1.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}

                    className="select-none whitespace-nowrap text-center font-display text-[25vw] font-semibold leading-none tracking-[0.012em] text-white md:text-[14vw] lg:text-[clamp(120px,12vw,180px)]"
                >
                    CURA
                </motion.div>
            </div>

            {/* Header */}
            <FloatingHeader />

            {/* Hero content */}
            <Container>
                <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-6 pt-28 sm:pb-10 sm:pt-36 md:pb-14 [@media(min-width:768px)_and_(max-height:800px)]:pt-28 [@media(min-width:768px)_and_(max-height:800px)]:pb-8">
                    <div className="max-w-3xl">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.6,
                                delay: reduceMotion ? 0 : 0.35,
                            }}
                            className="mb-6 [@media(min-width:768px)_and_(max-height:800px)]:mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md"
                        >
                            <span className="size-2 rounded-full bg-emerald-400" />
                            {t("badge")}
                        </motion.div>

                        {/* Main title */}
                        <motion.h1
                            variants={titleContainer}
                            initial="hidden"
                            animate="visible"
                            className="
                                max-w-3xl text-5xl font-bold leading-[0.98]
                                tracking-[-0.055em] text-white
                                sm:text-6xl md:text-6xl
                                lg:text-[clamp(48px,5vw,72px)]
                                [@media(min-width:768px)_and_(max-height:800px)]:text-[clamp(40px,4vw,54px)]
                            "
                        >
                            <motion.span variants={titleItem} className="block">
                                {t("titleStart")}
                            </motion.span>

                            <motion.span variants={titleItem} className="block">
                                {t("titleMiddle")}{" "}
                                <span className="font-display font-normal italic tracking-[-0.06em] text-emerald-200">
                                    {t("titleAccent")}
                                </span>
                            </motion.span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.7,
                                delay: reduceMotion ? 0 : 0.75,
                            }}
                            className="mt-7 [@media(min-width:768px)_and_(max-height:800px)]:mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg [@media(min-width:768px)_and_(max-height:800px)]:text-sm"
                        >
                            {t("description")}
                        </motion.p>

                        {/* CTA buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.7,
                                delay: reduceMotion ? 0 : 0.9,
                            }}
                            className="mt-8 [@media(min-width:768px)_and_(max-height:800px)]:mt-5 flex w-full items-center gap-3 sm:w-auto"
                        >
                            <ButtonLink
                                href="#contact"
                                variant="primary"
                                size="lg"
                                className="min-h-14 flex-1 justify-center rounded-full px-4 sm:flex-none sm:px-7 [@media(min-width:768px)_and_(max-height:800px)]:min-h-12"
                            >
                                {t("primaryCta")}
                                <ArrowRight
                                    size={18}
                                    className={isArabic ? "rotate-180" : ""}
                                />
                            </ButtonLink>

                            <a
                                href="tel:+21670000000"
                                aria-label={t("secondaryCta")}
                                className="flex size-14 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:min-h-14 sm:w-auto sm:gap-3 sm:px-7"
                            >
                                <Phone size={17} />
                                <span className="hidden sm:inline">
                                    {t("secondaryCta")}
                                </span>
                            </a>
                        </motion.div>
                    </div>


                    {/* Trust indicators */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            x: reduceMotion ? 0 : isArabic ? -25 : 25,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.8,
                            delay: reduceMotion ? 0 : 1.1,
                        }}
                        className="
        mt-8 grid w-full grid-cols-3 gap-2
        md:absolute md:bottom-14 md:end-0 md:mt-0
        md:w-[250px] md:grid-cols-1 md:gap-2
        [@media(min-width:768px)_and_(max-height:800px)]:bottom-8
        [@media(min-width:768px)_and_(max-height:800px)]:w-[220px]
        [@media(min-width:768px)_and_(max-height:800px)]:gap-1
    "
                    >
                        {trustItems.map((item, index) => (
                            <motion.div
                                key={item}
                                initial={{
                                    opacity: 0,
                                    y: reduceMotion ? 0 : 15,
                                }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: reduceMotion ? 0 : 0.5,
                                    delay: reduceMotion ? 0 : 1.15 + index * 0.12,
                                }}
                                className="
                flex min-w-0 items-start gap-1.5 py-2
                text-[10px] leading-snug text-white/90
                md:min-h-12 md:items-center md:gap-3 
                md:rounded-2xl md:border md:border-white/20
                md:bg-white/10 md:px-5 md:py-3
                md:text-xs md:font-semibold md:backdrop-blur-lg
                [@media(min-width:768px)_and_(max-height:800px)]:min-h-9
                [@media(min-width:768px)_and_(max-height:800px)]:gap-2
                [@media(min-width:768px)_and_(max-height:800px)]:rounded-xl
                [@media(min-width:768px)_and_(max-height:800px)]:px-3
                [@media(min-width:768px)_and_(max-height:800px)]:py-2
                [@media(min-width:768px)_and_(max-height:800px)]:text-[11px]
            "
                            >
                                <Check
                                    size={13}
                                    className="
                    mt-0.5 shrink-0 text-emerald-400
                    md:mt-0 md:size-[15px]
                "
                                />
                                <span>{item}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </Container>
        </section>
    );
}
