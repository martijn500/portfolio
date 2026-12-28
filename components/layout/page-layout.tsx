import React from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import type { I18nDictionary } from "@/lib/i18n";

type PageLayoutProps = {
  children: React.ReactNode;
  t: I18nDictionary;
};

const skipLink =
  "sr-only focus:not-sr-only focus:absolute focus:top-0 z-50 bg-ink text-white px-4 py-2 font-medium";

export default function PageLayout({ children, t }: PageLayoutProps) {
  return (
    <div className="min-h-screen antialiased">
      {/* Skip Links for Accessibility */}
      <a href="#main-content" className={`${skipLink} focus:left-0`}>
        {t.header.skipToMain}
      </a>
      <a href="#navigation" className={`${skipLink} focus:left-0`}>
        {t.header.skipToNav}
      </a>

      <header id="navigation" className="sticky top-0 z-40 bg-paper">
        <Header />
      </header>

      <main id="main-content">{children}</main>

      <footer>
        <Footer t={t} />
      </footer>
    </div>
  );
}
