
"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/layout/container";
import { assetPath } from "@/lib/asset-path";

const featureKeys = [
    "trained",
    "quality",
    "transparency",
    "reactivity",
] as const;

export function About() {
    const t = useTranslations("about");
    const locale = useLocale();
    const shouldReduceMotion = useReducedMotion();
    const isRTL = locale === "ar";

    return (
        <section
            id="about"
            dir={isRTL ? "rtl" : "ltr"}
            className="bg-[#f4f3ed] py-12 sm:py-16 lg:py-20"
        >
            <Container>
                <div className="relative isolate min-h-[500px] overflow-hidden rounded-[24px] sm:rounded-[28px] lg:min-h-[510px] lg:rounded-[32px]">
                    {/* Background image */}
                    <Image
                        src={assetPath("/quiSommeNous.webp")}
                        alt={t("imageAlt")}
                        fill
                        sizes="(max-width: 768px) 100vw, 1200px"
                        className="object-cover object-center"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 -z-0 bg-gradient-to-r from-[#071b15]/95 via-[#071b15]/75 to-[#071b15]/10" />
                    <div className="absolute inset-0 -z-0 bg-gradient-to-t from-[#071b15]/40 via-transparent to-[#071b15]/10" />

                    {/* Content */}
                    <div className="relative z-10 flex min-h-[500px] items-center px-6 py-12 sm:px-10 sm:py-14 lg:min-h-[510px] lg:px-12 lg:py-16">
                        <div className="w-full max-w-[550px]">
                            {/* Eyebrow */}
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.5 }}
                            >
                                <span className="inline-flex rounded-full bg-[#12614f] px-3.5 py-2 text-[11px] font-semibold text-white sm:text-xs">
                                    {t("eyebrow")}
                                </span>
                            </motion.div>

                            {/* Heading */}
                            <motion.h2
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.6, delay: 0.08 }}
                                className="mt-5 font-sans text-[clamp(2rem,3.4vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.045em] text-white"
                            >
                                {t("title")}{" "}
                                <span className="font-display font-normal italic tracking-[-0.035em] text-white">
                                    {t("titleEmphasis")}
                                </span>
                            </motion.h2>

                            {/* Description */}
                            <motion.p
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.55, delay: 0.16 }}
                                className="mt-5 max-w-[560px] text-[13px] leading-[1.75] text-white/85 sm:text-sm"
                            >
                                {t("description")}
                            </motion.p>

                            {/* Features */}
                            <div className="mt-6 grid max-w-[550px] grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-2.5">
                                {featureKeys.map((key, index) => (
                                    <motion.div
                                        key={key}
                                        initial={
                                            shouldReduceMotion
                                                ? false
                                                : { opacity: 0, y: 14 }
                                        }
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{
                                            duration: 0.45,
                                            delay: shouldReduceMotion ? 0 : 0.2 + index * 0.07,
                                        }}
                                        whileHover={
                                            shouldReduceMotion
                                                ? undefined
                                                : { y: -2 }
                                        }
                                        className="flex min-h-[45px] items-center gap-3 rounded-[14px] border border-white/30 bg-white/[0.16] px-4 py-3 backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.23]"
                                    >
                                        <Check
                                            size={14}
                                            strokeWidth={2.5}
                                            className="shrink-0 text-[#12614f]"
                                            aria-hidden="true"
                                        />

                                        <span className="text-xs font-semibold text-white sm:text-[13px]">
                                            {t(`features.${key}`)}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
