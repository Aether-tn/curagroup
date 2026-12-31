
"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { assetPath } from "@/lib/asset-path";

const services = [
    {
        id: "garden",
        image: "/Modern%20Coastal%20Villa%20Garden.png",
        alt: "Jardin paysager avec pelouse, palmiers et végétation",
        badge: "bg-brand text-white",
    },
    {
        id: "pool",
        image: "/Tropical%20Villa%20Pool%20Retreat.png",
        alt: "Piscine extérieure dans une villa contemporaine",
        badge: "bg-[#328FEA] text-white",
    },
    {
        id: "cleaning",
        image: "/Sunlit%20Living%20Room%20Cleaning%20Scene.png",
        alt: "Intérieur résidentiel lumineux et propre",
        badge: "bg-[#F4F3ED] text-[#37413D]",
    },
] as const;

const easing = [0.22, 1, 0.36, 1] as const;

export function Services() {
    const t = useTranslations("services");
    const shouldReduceMotion = useReducedMotion();
    const reduceMotion = shouldReduceMotion ?? false;

    return (
        <section
            id="services"
            aria-labelledby="services-title"
            className="relative py-16 sm:py-20 lg:py-24 [@media(min-width:1024px)_and_(max-height:800px)]:py-14"
        >
            <Container>
                {/* Section heading */}
                <div className="mb-8 flex flex-col gap-6 sm:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8 [@media(min-width:1024px)_and_(max-height:800px)]:mb-7">
                    <div className="min-w-0">
                        <span className="inline-flex items-center rounded-full bg-[#E5F1D4] px-4 py-2 font-sans text-xs font-semibold text-brand-dark sm:text-sm">
                            {t("eyebrow")}
                        </span>

                        <h2
                            id="services-title"
                            className="mt-5 font-sans text-[clamp(2.15rem,3.4vw,4rem)] font-bold leading-[1.12] tracking-[-0.045em] text-foreground sm:mt-6"
                        >
                            {t("title")}{" "}
                            <span className="font-display font-medium italic tracking-[-0.035em]">
                                {t("titleEmphasis")}
                            </span>
                        </h2>
                    </div>

                    {/* Desktop CTA */}
                    <Link
                        href="#contact"
                        className="hidden shrink-0 items-center justify-center gap-3 rounded-full bg-brand-dark px-7 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand lg:inline-flex"
                    >
                        {t("cta")}
                        <ArrowRight
                            size={18}
                            aria-hidden="true"
                            className="rtl:rotate-180"
                        />
                    </Link>
                </div>

                {/* Services cards */}
                <div
                    className="
                        -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3
                        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                        sm:-mx-6 sm:px-6
                        md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0
                        lg:grid-cols-3
                    "
                    aria-label={t("listLabel")}
                >
                    {services.map((service, index) => (
                        <motion.article
                            key={service.id}
                            initial={
                                reduceMotion
                                    ? false
                                    : { opacity: 0, y: 28 }
                            }
                            whileInView={
                                reduceMotion
                                    ? undefined
                                    : { opacity: 1, y: 0 }
                            }
                            viewport={{
                                once: true,
                                amount: 0.2,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: reduceMotion ? 0 : index * 0.12,
                                ease: easing,
                            }}
                            whileHover={
                                reduceMotion
                                    ? undefined
                                    : { y: -5 }
                            }
                            className="
                                group relative aspect-[0.82] w-[86%] shrink-0 snap-start
                                overflow-hidden rounded-[26px]
                                sm:w-[75%]
                                md:w-auto
                                lg:rounded-[28px]
                                [@media(min-width:1024px)_and_(max-height:800px)]:aspect-[1.05]
                            "
                        >
                            {/* Image */}
                            <div
                                className={`absolute inset-0 ${reduceMotion
                                    ? ""
                                    : "transition-transform duration-700 ease-out group-hover:scale-105"
                                    }`}
                            >
                                <Image
                                    src={assetPath(service.image)}
                                    alt={service.alt}
                                    fill
                                    priority={index === 0}
                                    sizes="
                                        (max-width: 639px) 86vw,
                                        (max-width: 767px) 75vw,
                                        (max-width: 1023px) 45vw,
                                        (max-height: 800px) 30vw,
                                        33vw
                                    "
                                    className="object-cover"
                                />
                            </div>

                            {/* Gradient overlay */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/5 to-black/70"
                            />

                            {/* Category badge */}
                            <span
                                className={`absolute left-5 top-5 z-10 inline-flex items-center rounded-full px-4 py-2 font-sans text-xs font-semibold sm:left-6 sm:top-6 ${service.badge}`}
                            >
                                {t(`${service.id}.category`)}
                            </span>

                            {/* Card content */}
                            <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-white sm:p-6 lg:p-7 [@media(min-width:1024px)_and_(max-height:800px)]:p-5">
                                <h3 className="font-sans text-[clamp(1.35rem,1.65vw,2rem)] font-bold leading-tight tracking-[-0.025em]">
                                    {t(`${service.id}.title`)}
                                </h3>

                                <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-white/90">
                                    {t(`${service.id}.description`)}
                                </p>

                                <Link
                                    href="#contact"
                                    aria-label={t(`${service.id}.linkLabel`)}
                                    className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-75"
                                >
                                    {t("cardCta")}

                                    <ArrowRight
                                        size={17}
                                        aria-hidden="true"
                                        className="rtl:rotate-180"
                                    />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
