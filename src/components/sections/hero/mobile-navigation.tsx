
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowRight, Phone, X } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { assetPath } from "@/lib/asset-path";
import { navigationItems } from "@/data/navigation";
import { LanguageSwitcher } from "./language-switcher";

export function MobileNavigation() {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations("Navigation");

    return (
        <Dialog.Root
            open={isOpen}
            onOpenChange={setIsOpen}
            modal
        >
            {/* Hamburger button */}
            <Dialog.Trigger asChild>
                <button
                    type="button"
                    aria-label="Open navigation menu"
                    className="relative z-[60] flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-colors duration-200 hover:bg-emerald-500/20 lg:hidden"
                >
                    <span className="relative flex h-4 w-5 flex-col justify-between">
                        <motion.span
                            animate={
                                isOpen
                                    ? { rotate: 45, y: 7 }
                                    : { rotate: 0, y: 0 }
                            }
                            className="h-0.5 w-full rounded-full bg-current"
                        />

                        <motion.span
                            animate={{ opacity: isOpen ? 0 : 1 }}
                            className="h-0.5 w-full rounded-full bg-current"
                        />

                        <motion.span
                            animate={
                                isOpen
                                    ? { rotate: -45, y: -7 }
                                    : { rotate: 0, y: 0 }
                            }
                            className="h-0.5 w-full rounded-full bg-current"
                        />
                    </span>
                </button>
            </Dialog.Trigger>

            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-40 bg-black/30 lg:hidden" />

                <AnimatePresence>
                    {isOpen && (
                        <Dialog.Content forceMount asChild>
                            <motion.div
                                initial={{ opacity: 0, y: -12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{
                                    duration: 0.25,
                                    ease: "easeInOut",
                                }}
                                className="fixed inset-0 z-50 h-dvh w-screen overflow-y-auto bg-brand-dark px-6 pb-7 pt-5 outline-none lg:hidden"
                            >
                                <Dialog.Title className="sr-only">
                                    Navigation principale
                                </Dialog.Title>

                                <Dialog.Description className="sr-only">
                                    Navigation du site CURA Group.
                                </Dialog.Description>

                                {/* Logo and close button */}
                                <div className="mb-10 flex items-center justify-between">
                                    <Image
                                        src={assetPath("/cura-logo-creme.webp")}
                                        alt="CURA Group"
                                        width={135}
                                        height={51}
                                        priority
                                        className="h-auto w-[105px] shrink-0 object-contain"
                                    />

                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            aria-label="Close navigation menu"
                                            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-emerald-500/20"
                                        >
                                            <X size={20} />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                {/* Navigation */}
                                <nav aria-label="Mobile navigation">
                                    <motion.ul
                                        initial="hidden"
                                        animate="visible"
                                        variants={{
                                            hidden: {},
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.07,
                                                    delayChildren: 0.1,
                                                },
                                            },
                                        }}
                                        className="divide-y divide-white/10"
                                    >
                                        {navigationItems.map((item, index) => (
                                            <motion.li
                                                key={item.key}
                                                variants={{
                                                    hidden: {
                                                        opacity: 0,
                                                        x: -16,
                                                    },
                                                    visible: {
                                                        opacity: 1,
                                                        x: 0,
                                                        transition: {
                                                            duration: 0.35,
                                                        },
                                                    },
                                                }}
                                            >
                                                <Dialog.Close asChild>
                                                    <Link
                                                        href={item.href}
                                                        className="group flex min-h-[59px] items-center gap-5 py-3"
                                                    >
                                                        <span className="text-[10px] font-medium tabular-nums text-emerald-400/70">
                                                            {String(index + 1).padStart(2, "0")}
                                                        </span>

                                                        <span className="flex-1 text-[15px] font-semibold text-white transition-colors group-hover:text-emerald-300">
                                                            {t(item.key)}
                                                        </span>

                                                        <ArrowRight
                                                            size={15}
                                                            strokeWidth={1.5}
                                                            className="text-white/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-emerald-300"
                                                        />
                                                    </Link>
                                                </Dialog.Close>
                                            </motion.li>
                                        ))}

                                        <motion.li
                                            initial={{
                                                opacity: 0,
                                                x: -16,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            transition={{
                                                duration: 0.35,
                                                delay: 0.45,
                                            }}
                                        >
                                            <Dialog.Close asChild>
                                                <Link
                                                    href="#contact"
                                                    className="group flex min-h-[59px] items-center gap-5 py-3"
                                                >
                                                    <span className="text-[10px] font-medium tabular-nums text-emerald-400/70">
                                                        06
                                                    </span>

                                                    <span className="flex-1 text-[15px] font-semibold text-white group-hover:text-emerald-300">
                                                        {t("contact")}
                                                    </span>

                                                    <ArrowRight
                                                        size={15}
                                                        className="text-white/60"
                                                    />
                                                </Link>
                                            </Dialog.Close>
                                        </motion.li>
                                    </motion.ul>
                                </nav>

                                {/* Language switcher */}
                                <div className="mt-5 border-t border-white/10 pt-5">
                                    <LanguageSwitcher />
                                </div>

                                {/* Contact section */}
                                <motion.section
                                    initial={{
                                        opacity: 0,
                                        y: 18,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.35,
                                    }}
                                    className="mt-auto pt-12"
                                    aria-labelledby="mobile-contact-title"
                                >
                                    <h2
                                        id="mobile-contact-title"
                                        className="font-display text-[22px] font-semibold tracking-tight text-white"
                                    >
                                        Un projet entretien ?
                                    </h2>

                                    <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-white/65">
                                        Jardin, piscine et nettoyage. Devis gratuit, sans engagement.
                                    </p>

                                    <div className="mt-4 flex items-center gap-3">
                                        <Dialog.Close asChild>
                                            <ButtonLink
                                                href="#contact"
                                                variant="primary"
                                                size="md"
                                                className="min-h-12 flex-1 px-4 text-xs"
                                            >
                                                Obtenir mon devis
                                                <ArrowRight size={16} />
                                            </ButtonLink>
                                        </Dialog.Close>

                                        <Dialog.Close asChild>
                                            <a
                                                href="tel:+21670000000"
                                                aria-label="Appeler CURA Group"
                                                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-emerald-700"
                                            >
                                                <Phone
                                                    size={17}
                                                    strokeWidth={1.6}
                                                />
                                            </a>
                                        </Dialog.Close>
                                    </div>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[9px] text-white/55">
                                        <Dialog.Close asChild>
                                            <a href="mailto:contact@cura.group">
                                                contact@cura.group
                                            </a>
                                        </Dialog.Close>

                                        <Dialog.Close asChild>
                                            <a href="tel:+21670000000">
                                                +216 70 000 000
                                            </a>
                                        </Dialog.Close>
                                    </div>
                                </motion.section>
                            </motion.div>
                        </Dialog.Content>
                    )}
                </AnimatePresence>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
