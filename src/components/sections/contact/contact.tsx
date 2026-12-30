
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/layout/container";

const services = ["garden", "pool", "cleaning"] as const;

type Service = (typeof services)[number];

export function Contact() {
    const t = useTranslations("contact");
    const locale = useLocale();
    const shouldReduceMotion = useReducedMotion();
    const isRTL = locale === "ar";

    const [selectedService, setSelectedService] =
        useState<Service>("garden");

    const sectionMotion = {
        initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: "easeOut" as const },
    };

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        // TODO: Connect this form to the quote-request API.
        // The form is not sent anywhere until the backend is integrated.
    }

    return (
        <section
            id="contact"
            dir={isRTL ? "rtl" : "ltr"}
            className="bg-[#f4f3ed] py-12 sm:py-16 lg:py-20"
        >
            <Container>
                <div className="grid overflow-hidden rounded-[24px] bg-[#0b3025] sm:rounded-[28px] lg:min-h-[490px] lg:grid-cols-2 lg:items-center lg:gap-10 lg:rounded-[32px] lg:px-12 lg:py-12">
                    {/* Contact information */}
                    <motion.div
                        {...sectionMotion}
                        className="px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12 lg:px-0 lg:py-6"
                    >
                        <span className="inline-flex rounded-full bg-[#12614f] px-3.5 py-2 text-[11px] font-semibold text-white sm:text-xs">
                            {t("eyebrow")}
                        </span>

                        <h2 className="mt-5 font-sans text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.045em] text-white">
                            {t("title")}{" "}
                            <span className="font-display font-normal italic">
                                {t("titleEmphasis")}
                            </span>
                        </h2>

                        <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                            {t("description")}
                        </p>

                        <div className="mt-7 flex flex-col gap-3.5">
                            <a
                                href="mailto:contact@curagroup.tn"
                                className="group flex items-center gap-3 text-sm text-white transition-colors hover:text-[#b9d6a7]"
                            >
                                <Mail
                                    size={17}
                                    className="shrink-0 text-[#277d68]"
                                    aria-hidden="true"
                                />
                                <span>contact@curagroup.tn</span>
                            </a>

                            <a
                                href="tel:+216"
                                className="group flex items-center gap-3 text-sm text-white transition-colors hover:text-[#b9d6a7]"
                            >
                                <Phone
                                    size={17}
                                    className="shrink-0 text-[#277d68]"
                                    aria-hidden="true"
                                />
                                <span>{t("phone")}</span>
                            </a>

                            <div className="flex items-center gap-3 text-sm text-white">
                                <MapPin
                                    size={17}
                                    className="shrink-0 text-[#277d68]"
                                    aria-hidden="true"
                                />
                                <span>{t("location")}</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Quote form */}
                    <motion.div
                        {...sectionMotion}
                        transition={{
                            duration: 0.55,
                            delay: shouldReduceMotion ? 0 : 0.12,
                            ease: "easeOut",
                        }}
                        className="mx-4 mb-5 rounded-[20px] bg-white p-5 sm:mx-8 sm:mb-8 sm:rounded-[24px] sm:p-6 lg:mx-0 lg:mb-0 lg:p-6"
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-3"
                        >
                            {/* Service selection */}
                            <div
                                className="grid grid-cols-3 gap-2"
                                role="group"
                                aria-label={t("serviceLabel")}
                            >
                                {services.map((service) => {
                                    const isSelected =
                                        selectedService === service;

                                    return (
                                        <button
                                            key={service}
                                            type="button"
                                            aria-pressed={isSelected}
                                            onClick={() =>
                                                setSelectedService(service)
                                            }
                                            className={`min-h-11 rounded-xl px-2 py-3 text-xs font-semibold transition-colors duration-200 sm:text-sm ${isSelected
                                                    ? "bg-[#12614f] text-white"
                                                    : "bg-[#f4f3ef] text-[#17251f] hover:bg-[#e9eee7]"
                                                }`}
                                        >
                                            {t(`services.${service}`)}
                                        </button>
                                    );
                                })}
                            </div>

                            <input
                                type="hidden"
                                name="service"
                                value={selectedService}
                            />

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="sr-only"
                                >
                                    {t("nameLabel")}
                                </label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    placeholder={t("namePlaceholder")}
                                    className="h-[52px] w-full rounded-[15px] border border-transparent bg-[#f4f3ef] px-4 text-sm text-[#17251f] outline-none transition focus:border-[#12614f] focus:ring-2 focus:ring-[#12614f]/10"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label
                                    htmlFor="contact-phone"
                                    className="sr-only"
                                >
                                    {t("phoneLabel")}
                                </label>
                                <input
                                    id="contact-phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    required
                                    placeholder={t("phonePlaceholder")}
                                    className="h-[52px] w-full rounded-[15px] border border-transparent bg-[#f4f3ef] px-4 text-sm text-[#17251f] outline-none transition focus:border-[#12614f] focus:ring-2 focus:ring-[#12614f]/10"
                                />
                            </div>

                            {/* City */}
                            <div>
                                <label
                                    htmlFor="contact-city"
                                    className="sr-only"
                                >
                                    {t("cityLabel")}
                                </label>
                                <select
                                    id="contact-city"
                                    name="city"
                                    required
                                    defaultValue=""
                                    className="h-[52px] w-full appearance-none rounded-[15px] border border-transparent bg-[#f4f3ef] px-4 text-sm text-[#7b817d] outline-none transition focus:border-[#12614f] focus:ring-2 focus:ring-[#12614f]/10"
                                >
                                    <option value="" disabled>
                                        {t("cityPlaceholder")}
                                    </option>
                                    {(
                                        [
                                            "Tunis",
                                            "Ariana",
                                            "Ben Arous",
                                            "La Manouba",
                                            "Nabeul",
                                            "Sousse",
                                            "Monastir",
                                            "Sfax",
                                            "Other",
                                        ] as const
                                    ).map((city) => (
                                        <option
                                            key={city}
                                            value={city}
                                            className="text-[#17251f]"
                                        >
                                            {t(`cities.${city}`)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="group mt-0.5 flex h-[53px] w-full items-center justify-center gap-3 rounded-full bg-[#12614f] px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#0e4f40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12614f] focus-visible:ring-offset-2"
                            >
                                {t("submit")}
                                <ArrowRight
                                    size={17}
                                    className={`transition-transform duration-300 group-hover:translate-x-1 ${isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                                        }`}
                                    aria-hidden="true"
                                />
                            </button>

                            <p className="text-center text-[11px] text-[#858b87]">
                                {t("disclaimer")}
                            </p>
                        </form>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
