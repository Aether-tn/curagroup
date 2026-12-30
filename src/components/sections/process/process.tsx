
"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import { Container } from "@/components/layout/container";

const steps = [
    { id: "describe", number: "01" },
    { id: "quote", number: "02" },
    { id: "care", number: "03" },
] as const;

const easing = [0.22, 1, 0.36, 1] as const;

export function Process() {
    const t = useTranslations("process");
    const shouldReduceMotion = useReducedMotion();
    const reduceMotion = shouldReduceMotion ?? false;

    return (
        <section
            id="process"
            aria-labelledby="process-title"
            className="
                relative py-14 sm:py-16 lg:py-20
                [@media(min-width:1024px)_and_(max-height:800px)]:py-12
            "
        >
            <Container>
                {/* Section heading */}
                <div className="mb-8 sm:mb-9 lg:mb-10">
                    <span
                        className="
                            inline-flex items-center rounded-full
                            bg-[#E5F1D4] px-4 py-2
                            font-sans text-xs font-semibold text-brand-dark
                        "
                    >
                        {t("eyebrow")}
                    </span>

                    <h2
                        id="process-title"
                        className="
                            mt-5 font-sans
                            text-[clamp(2.25rem,3.2vw,3.75rem)]
                            font-bold leading-[1.1]
                            tracking-[-0.045em] text-foreground
                            [@media(min-width:1024px)_and_(max-height:800px)]:text-[clamp(2.2rem,3vw,3.25rem)]
                        "
                    >
                        {t("title")}{" "}
                        <span className="font-display font-medium italic tracking-[-0.035em]">
                            {t("titleEmphasis")}
                        </span>
                    </h2>
                </div>

                {/* Process steps */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {steps.map((step, index) => {
                        const isLast = index === steps.length - 1;

                        return (
                            <motion.article
                                key={step.id}
                                initial={
                                    reduceMotion
                                        ? false
                                        : { opacity: 0, y: 22 }
                                }
                                whileInView={
                                    reduceMotion
                                        ? undefined
                                        : { opacity: 1, y: 0 }
                                }
                                viewport={{
                                    once: true,
                                    amount: 0.25,
                                }}
                                whileHover={
                                    reduceMotion
                                        ? undefined
                                        : { y: -5 }
                                }
                                transition={{
                                    duration: 0.6,
                                    delay: reduceMotion ? 0 : index * 0.12,
                                    ease: easing,
                                }}
                                className={`
                                    group flex min-h-[190px] flex-col
                                    rounded-[22px] p-6
                                    sm:min-h-[205px] sm:p-7
                                    lg:min-h-[245px] lg:rounded-[24px] lg:p-8
                                    [@media(min-width:1024px)_and_(max-height:800px)]:min-h-[210px]
                                    [@media(min-width:1024px)_and_(max-height:800px)]:p-6
                                    ${isLast
                                        ? "bg-brand-dark text-white"
                                        : "bg-white text-foreground"
                                    }
                                `}
                            >
                                {/* Step number */}
                                <span
                                    className={`
                                        flex size-11 shrink-0 items-center justify-center
                                        rounded-xl font-sans text-sm font-bold
                                        transition-transform duration-300
                                        ${isLast
                                            ? "bg-brand text-white"
                                            : "bg-[#E5F1D4] text-brand-dark"
                                        }
                                        ${reduceMotion ? "" : "group-hover:scale-105"}
                                    `}
                                    aria-label={t("stepNumber", {
                                        number: index + 1,
                                    })}
                                >
                                    {index + 1}
                                </span>

                                {/* Step content */}
                                <div className="mt-5 lg:mt-6">
                                    <h3
                                        className="
                                            font-sans text-lg font-bold
                                            leading-snug tracking-[-0.025em]
                                            sm:text-xl
                                            lg:text-[1.35rem]
                                            [@media(min-width:1024px)_and_(max-height:800px)]:text-lg
                                        "
                                    >
                                        {t(`${step.id}.title`)}
                                    </h3>

                                    <p
                                        className={`
                                            mt-2 max-w-sm font-sans
                                            text-[13px] leading-[1.7]
                                            sm:text-sm
                                            ${isLast
                                                ? "text-white/70"
                                                : "text-foreground/60"
                                            }
                                        `}
                                    >
                                        {t(`${step.id}.description`)}
                                    </p>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
