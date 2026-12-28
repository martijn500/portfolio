import type { ElementType } from "react";
import { AppWindow, Briefcase, Lightbulb, Palmtree, Users } from "lucide-react";
import type { I18nDictionary } from "@/lib/i18n";

export type NavSection = { id: string; label: string; icon: ElementType };

export function getNavSections(t: I18nDictionary): NavSection[] {
  return [
    { id: "studio", label: t.studio.navLabel, icon: AppWindow },
    { id: "featured", label: t.workTitle, icon: Briefcase },
    { id: "philosophy", label: t.hero.philosophyTitle, icon: Lightbulb },
    { id: "community", label: "Community", icon: Users },
    { id: "about-life", label: t.hero.aboutLifeTitle, icon: Palmtree },
  ];
}
