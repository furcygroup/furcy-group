import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Entete } from "@/components/Entete";
import { PiedDePage } from "@/components/PiedDePage";
import { BRAND_NAME, BRAND_SHORT, CONTACT_EMAIL, LOGO } from "@/config/site";
import { adresse } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: BRAND_SHORT,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND_NAME,
  url: adresse("/"),
  logo: adresse(LOGO),
  ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
};

export default function Gabarit({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bleu focus:px-4 focus:py-3 focus:font-bold focus:text-white"
        >
          Aller au contenu
        </a>
        <Entete />
        <main id="contenu">{children}</main>
        <PiedDePage />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  );
}
