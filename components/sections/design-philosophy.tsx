import SectionHeading from "@/components/ui/section-heading";
import type { I18nDictionary } from "@/lib/i18n";

type DesignPhilosophyProps = {
  t: I18nDictionary;
};

export default function DesignPhilosophy({ t }: DesignPhilosophyProps) {
  return (
    <>
      <SectionHeading id="philosophy-heading">{t.hero.philosophyTitle}</SectionHeading>

      <div className="mx-auto max-w-6xl px-5 md:px-8 lg:px-12 py-6 leading-relaxed">
        <p className="text-2xl md:text-3xl">{t.hero.philosophyText}</p>
      </div>
    </>
  );
}
