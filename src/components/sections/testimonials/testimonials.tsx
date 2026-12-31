
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import { Container } from "@/components/layout/container";
import { assetPath } from "@/lib/asset-path";

const reviewKeys = ["garden", "pool", "cleaning"] as const;

const reviewImages = {
    garden: "/Modern%20Coastal%20Villa%20Garden.png",
    pool: "/Tropical%20Villa%20Pool%20Retreat.png",
    cleaning: "/Sunlit%20Living%20Room%20Cleaning%20Scene.png",
};

export function Testimonials() {
    const t = useTranslations("testimonials");
    const shouldReduceMotion = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section
            id="testimonials"
            className="bg-[#f4f3ed] py-16 sm:py-20 lg:py-24"
        >
            <Container>
                {/* Section heading */}
                <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <motion.span
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45 }}
                            className="inline-flex rounded-full bg-[#e5efcf] px-3.5 py-2 text-[11px] font-semibold text-[#315d2a] sm:text-xs"
                        >
                            {t("eyebrow")}
                        </motion.span>

                        <motion.h2
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.06 }}
                            className="mt-4 font-sans text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-[-0.045em] text-[#0b3025]"
                        >
                            {t("title")}{" "}
                            <span className="font-display font-normal italic">
                                {t("titleEmphasis")}
                            </span>
                        </motion.h2>
                    </div>


                </div>

                {/* Review cards */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {reviewKeys.map((key, index) => (
                        <motion.article
                            key={key}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 20 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.5,
                                delay: shouldReduceMotion ? 0 : index * 0.08,
                            }}
                            className={`flex min-h-[205px] flex-col justify-between rounded-[22px] bg-white p-6 shadow-[0_4px_24px_rgba(11,48,37,0.025)] sm:p-7 ${index === activeIndex ? "flex" : "hidden"
                                } md:flex`}
                        >
                            <div>
                                {/* Stars */}
                                <div
                                    aria-label={t("ratingLabel")}
                                    className="text-[19px] leading-none tracking-[2px] text-[#e5b044]"
                                >
                                    ★★★★★
                                </div>

                                {/* Quote */}
                                <blockquote className="mt-4 text-[15px] font-semibold leading-[1.6] text-[#17251f] sm:text-base">
                                    {t(`reviews.${key}.quote`)}
                                </blockquote>
                            </div>

                            {/* Customer */}
                            <div className="mt-5 flex items-center gap-3">
                                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                                    <Image
                                        src={assetPath(reviewImages[key])}
                                        alt=""
                                        fill
                                        sizes="44px"
                                        className="object-cover"
                                    />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[#17251f]">
                                        {t(`reviews.${key}.name`)}
                                    </p>
                                    <p className="mt-0.5 text-xs text-[#7b817d]">
                                        {t(`reviews.${key}.category`)}
                                    </p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Mobile pagination */}
                <div className="mt-6 flex flex-col items-center gap-3 md:hidden">
                    <div
                        className="flex items-center justify-center gap-2"
                        aria-label={t("paginationLabel")}
                    >
                        {reviewKeys.map((key, index) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={t("goToReview", { number: index + 1 })}
                                aria-current={activeIndex === index ? "true" : undefined}
                                className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index
                                    ? "w-5 bg-[#0b3025]"
                                    : "w-1.5 bg-[#c9ceca] hover:bg-[#8e9991]"
                                    }`}
                            />
                        ))}
                    </div>


                </div>
            </Container>
        </section >
    );
}
