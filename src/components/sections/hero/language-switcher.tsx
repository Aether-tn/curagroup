
"use client";

import { useState, useTransition } from "react";

import { Globe } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import { useLocale } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";

const locales = [
    { code: "fr", label: "FR" },
    { code: "en", label: "EN" },
    { code: "ar", label: "عربي" },
] as const;

type Locale = (typeof locales)[number]["code"];

export function LanguageSwitcher() {
    const locale = useLocale();
    const pathname = usePathname();
    const router = useRouter();

    const [pendingLocale, setPendingLocale] = useState<Locale | null>(null);
    const [isPending, startTransition] = useTransition();

    const activeLocale = pendingLocale ?? locale;

    function changeLocale(nextLocale: Locale) {
        if (nextLocale === locale || isPending) return;

        setPendingLocale(nextLocale);

        startTransition(() => {
            router.replace(pathname, {
                locale: nextLocale,
                scroll: false,
            });
        });
    }

    return (
        <LayoutGroup id="cura-language-switcher">
            <nav
                aria-label="Language selection"
                className="flex w-fit shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-xl"
            >
                <Globe
                    size={15}
                    strokeWidth={1.7}
                    className="mx-2 text-white/80"
                    aria-hidden="true"
                />
                {locales.map((item) => {
                    const isActive = activeLocale === item.code;

                    return (
                        <motion.button
                            key={item.code}
                            type="button"
                            lang={item.code}
                            dir={item.code === "ar" ? "rtl" : "ltr"}
                            aria-pressed={isActive}
                            disabled={isPending}
                            onClick={() => changeLocale(item.code)}
                            whileHover={{ backgroundColor: isActive ? undefined : "rgba(255,255,255,0.12)" }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="relative isolate cursor-pointer rounded-full px-2.5 py-1.5 text-[12px] font-medium text-white transition-colors duration-200 hover:text-emerald-200"
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="active-language"
                                    className="absolute inset-0 -z-10 rounded-full bg-white/20"
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 28,
                                        mass: 0.8,
                                    }}
                                />
                            )}

                            <span className="relative">{item.label}</span>
                        </motion.button>
                    );
                })}
            </nav>
        </LayoutGroup>
    );
}
