
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";

import { Container } from "@/components/layout/container";

const faqKeys = [
    "freeQuote",
    "services",
    "areas",
    "tracking",
    "payment",
] as const;

export function FAQ() {
    const t = useTranslations("faq");
    const locale = useLocale();
    const isRTL = locale === "ar";
    const shouldReduceMotion = useReducedMotion();

    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section
            id="faq"
            dir={isRTL ? "rtl" : "ltr"}
            className="bg-[#f4f3ed] py-16 sm:py-20 lg:py-24"
        >
            <Container>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.5fr] lg:gap-16">
                    {/* Intro */}
                    <div className="max-w-md">
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-flex rounded-full bg-[#e5efcf] px-3.5 py-2 text-[11px] font-semibold text-[#315d2a] sm:text-xs">
                                {t("eyebrow")}
                            </span>

                            <h2 className="mt-5 font-sans text-[clamp(2.25rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.045em] text-[#0b3025]">
                                {t("title")}
                                <br />
                                <span className="font-display font-normal italic">
                                    {t("titleEmphasis")}
                                </span>
                            </h2>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-[#737b75]">
                                {t("description")}{" "}
                                <a
                                    href="#contact"
                                    className="font-medium text-[#12614f] underline decoration-[#12614f]/40 underline-offset-4 transition hover:decoration-[#12614f]"
                                >
                                    {t("contactLink")}
                                </a>
                            </p>
                        </motion.div>
                    </div>

                    {/* Accordion */}
                    <div className="flex flex-col gap-2.5">
                        {faqKeys.map((key, index) => {
                            const isOpen = activeIndex === index;
                            const panelId = `faq-panel-${key}`;

                            return (
                                <motion.div
                                    key={key}
                                    initial={
                                        shouldReduceMotion
                                            ? false
                                            : { opacity: 0, y: 14 }
                                    }
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: shouldReduceMotion ? 0 : index * 0.05,
                                    }}
                                    className={`overflow-hidden rounded-[22px] bg-white transition-colors duration-200 ${isOpen
                                        ? "border-2 border-[#12614f]"
                                        : "border-2 border-transparent"
                                        }`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() =>
                                            setActiveIndex(isOpen ? null : index)
                                        }
                                        className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 text-start sm:px-6"
                                    >
                                        <span className="text-sm font-semibold leading-6 text-[#17251f] sm:text-base">
                                            {t(`questions.${key}.question`)}
                                        </span>

                                        <span
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${isOpen
                                                ? "bg-[#12614f] text-white"
                                                : "bg-[#f4f3ed] text-[#0b3025]"
                                                }`}
                                        >
                                            {isOpen ? (
                                                <Minus size={16} />
                                            ) : (
                                                <Plus size={16} />
                                            )}
                                        </span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={panelId}
                                                key="answer"
                                                initial={
                                                    shouldReduceMotion
                                                        ? false
                                                        : { height: 0, opacity: 0 }
                                                }
                                                animate={{
                                                    height: "auto",
                                                    opacity: 1,
                                                }}
                                                exit={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                transition={{
                                                    duration: shouldReduceMotion
                                                        ? 0
                                                        : 0.25,
                                                    ease: "easeInOut",
                                                }}
                                                className="overflow-hidden"
                                            >
                                                <p className="px-5 pb-5 text-sm leading-7 text-[#737b75] sm:px-6">
                                                    {t(`questions.${key}.answer`)}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}
