import type { I18nDictionary } from "@/lib/i18n";

/** The principles as numbered steps, like the instructions on a papercraft sheet */
export default function Principles({ t }: { t: I18nDictionary }) {
  return (
    <ol className="mt-14 grid md:grid-cols-3 border-t-3 border-ink">
      {t.principles.map((principle, index) => (
        <li
          key={principle.title}
          className="py-7 border-ink border-dashed max-md:not-first:border-t-3 md:pr-8 md:not-first:border-l-3 md:not-first:pl-8"
        >
          <span aria-hidden="true" className="font-wide block text-[5rem] leading-none">
            {index + 1}
          </span>
          <h3 className="mt-4 text-[1.625rem] md:text-[clamp(1.125rem,2.05vw,1.625rem)] leading-[1.05]">
            {principle.title}
          </h3>
          <p className="mt-3 leading-relaxed">{principle.description}</p>
        </li>
      ))}
    </ol>
  );
}
