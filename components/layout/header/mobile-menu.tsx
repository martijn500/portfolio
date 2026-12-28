"use client";
import React from "react";
import { Menu } from "lucide-react";
import IconButton from "@/components/ui/icon-button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/context/language-context";
import type { NavSection } from "./navigation";
import { LanguageSwitcher } from "./language-switcher";

interface MobileMenuProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  activeSection: string;
  sections: NavSection[];
}

export function MobileMenu({ menuOpen, setMenuOpen, activeSection, sections }: MobileMenuProps) {
  const { t } = useLanguage();
  const headerCopy = t.header;

  return (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetTrigger asChild className="lg:hidden">
        <IconButton
          aria-label={headerCopy.menu.aria}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          suppressHydrationWarning
        >
          <Menu className="w-5 h-5 text-foreground" aria-hidden="true" />
        </IconButton>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] bg-paper border-l-3 border-dashed border-ink">
        <SheetHeader>
          <SheetTitle>{headerCopy.menu.label}</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-6 overflow-y-auto px-4 pb-4">
          {/* Navigation section - mobile only */}
          <div>
            <h3 className="text-base font-semibold mb-3" id="navigation-section">
              {headerCopy.navigation.label}
            </h3>
            <nav
              className="flex flex-col gap-2"
              role="navigation"
              aria-labelledby="navigation-section"
            >
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-3 text-base transition-colors",
                      activeSection === section.id
                        ? "bg-ink text-white font-medium"
                        : "hover:bg-ink/10"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{section.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Divider between navigation and settings on mobile */}
          <div className="md:hidden border-t-2 border-dashed border-ink" />

          {/* Language section */}
          <LanguageSwitcher />
        </div>
      </SheetContent>
    </Sheet>
  );
}
