
"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Container } from "@/components/layout/container";
import { assetPath } from "@/lib/asset-path";

const navigationKeys = [
    { key: "services", href: "#services" },
    { key: "about", href: "#about" },
    { key: "reviews", href: "#testimonials" },
    { key: "faq", href: "#faq" },
    { key: "contact", href: "#contact" },
    { key: "clientArea", href: "#espace-client" },
] as const;

export function Footer() {
    const t = useTranslations("footer");
    const locale = useLocale();
    const isRTL = locale === "ar";
    const currentYear = new Date().getFullYear();

    return (
        <footer
            dir={isRTL ? "rtl" : "ltr"}
            className="bg-[#0b3025] py-10 text-white sm:py-12"
        >
            <Container>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                    {/* Brand */}
                    <a
                        href="#top"
                        aria-label={t("homeLink")}
                        className="flex w-fit items-center"
                    >
                        <Image
                            src={assetPath("/cura-logo-creme.webp")}
                            alt="CURA Group"
                            width={160}
                            height={60}
                            priority
                            className="h-auto w-[135px] object-contain"
                        />
                    </a>

                    {/* Navigation */}
                    <nav aria-label={t("navigationLabel")}>
                        <ul className="flex flex-wrap items-center gap-x-5 gap-y-4 lg:justify-center lg:gap-x-6">
                            {navigationKeys.map(({ key, href }) => (
                                <li key={key}>
                                    <a
                                        href={href}
                                        className="text-xs text-white/80 transition-colors duration-200 hover:text-[#b9d6a7] sm:text-sm"
                                    >
                                        {t(`links.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* CTA */}
                    <a
                        href="#contact"
                        className="group flex min-h-12 w-fit items-center justify-center gap-3 rounded-full bg-[#12614f] px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#19735e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b3025]"
                    >
                        {t("quoteButton")}

                        <ArrowRight
                            size={16}
                            className={`transition-transform duration-300 ${isRTL
                                    ? "rotate-180 group-hover:-translate-x-1"
                                    : "group-hover:translate-x-1"
                                }`}
                            aria-hidden="true"
                        />
                    </a>
                </div>

                {/* Copyright */}
                <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="text-[11px] text-white/50">
                        © {currentYear} CURA GROUP
                    </p>
                </div>
            </Container>
        </footer>
    );
}
