"use client";
import React from "react";
import { useActiveSection } from "@/lib/hooks/use-active-section";
import { langPath } from "@/lib/constants";
import { useLanguage } from "@/lib/context/language-context";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { getNavSections } from "./navigation";

export default function Header() {
  const { lang, t } = useLanguage();
  const sections = getNavSections(t);
  const activeSection = useActiveSection(sections.map((section) => section.id));
  const [menuOpen, setMenuOpen] = React.useState(false);
  const otherLang = lang === "nl" ? "en" : "nl";

  return (
    <nav
      className="wrap flex h-16 items-center justify-between gap-6"
      aria-label={t.header.mainNavigation}
    >
      <a
        href="#main-content"
        className="py-2.5 font-semibold whitespace-nowrap"
        aria-label={`${t.profile.name} - Home`}
      >
        {t.profile.name}
      </a>

      <div className="hidden lg:flex items-center gap-1 -mr-3">
        <DesktopNav sections={sections} activeSection={activeSection} />
        <a
          href={langPath(otherLang)}
          lang={otherLang}
          hrefLang={otherLang}
          className="ml-3 border-l-2 border-dashed border-ink py-2.5 pl-6 pr-3 font-semibold decoration-3 underline-offset-8 hover:underline"
        >
          {otherLang === "nl" ? "Nederlands" : "English"}
        </a>
      </div>

      <MobileMenu
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeSection={activeSection}
        sections={sections}
      />
    </nav>
  );
}
