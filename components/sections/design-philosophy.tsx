import SectionHeading from "@/components/ui/section-heading";
import Principles from "@/components/sections/principles";
import type { I18nDictionary } from "@/lib/i18n";

export default function DesignPhilosophy({ t }: { t: I18nDictionary }) {
  return (
    <div className="wrap py-20 md:py-28">
      <SectionHeading id="philosophy-heading">
        {t.hero.philosophyHeading.map((line) => (
          <span key={line} className="block">
            {line}{" "}
          </span>
        ))}
      </SectionHeading>
      <p className="mt-8 max-w-[34em] text-xl md:text-2xl leading-normal font-medium text-pretty">
        {t.hero.philosophyText}
      </p>
      <Principles t={t} />
    </div>
  );
}
