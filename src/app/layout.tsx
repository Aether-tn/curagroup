import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  title: {
    default: "CURA Group | Votre maison, toujours impeccable",
    template: "%s | CURA Group",
  },
  description:
    "Jardin, piscine et nettoyage par une seule équipe de confiance. Demandez votre devis gratuit avec CURA Group.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} ${fraunces.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
