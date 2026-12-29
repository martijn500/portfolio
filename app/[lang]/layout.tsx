import "../globals.css";
import { Archivo } from "next/font/google";

// Variable font: the width axis gives the headings their expanded look
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

import type { Metadata, Viewport } from "next";
import { i18n, type LangKey } from "@/lib/i18n";
import { LanguageProvider } from "@/lib/context/language-context";
import { PAPER_COLOR } from "@/lib/utils";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Martijn van der Wijst - Tech Lead UX & Design Systems",
  description: "UX specialist / Tech Lead UX - design systems, tokens, accessibility.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: PAPER_COLOR,
};

// Any other address is a 404 instead of a page in the fallback language
export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "nl" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const validLang = (["en", "nl"] as const).includes(lang as any) ? (lang as LangKey) : "en";
  const dictionary = i18n[validLang];

  return (
    <html lang={validLang} className={archivo.variable}>
      <head>
        <meta name="description" content={metadata.description ?? ""} />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <LanguageProvider lang={validLang} dictionary={dictionary}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
