import { ArrowUpRight } from "lucide-react";
import ExternalLink from "@/components/common/external-link";
import SectionHeading from "@/components/ui/section-heading";
import type { I18nDictionary } from "@/lib/i18n";

export default function Community({ t }: { t: I18nDictionary }) {
  return (
    <div className="wrap py-20 md:py-28">
      <SectionHeading id="community-heading">{t.communityTitle}</SectionHeading>
      <div className="mt-10 grid lg:grid-cols-12 gap-x-12 gap-y-10">
        <p className="lg:col-span-5 text-xl leading-relaxed">{t.communitySummary}</p>
        <ul className="lg:col-span-7 border-y-3 border-ink">
          {t.community.map((item) => (
            <li
              key={item}
              className="py-3.5 text-lg leading-snug border-ink border-dashed not-first:border-t-2"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <h3 className="mt-20 mb-6 text-[clamp(1.625rem,3.8vw,3.25rem)] leading-none">
        {t.writingTitle}
      </h3>
      <ul className="border-y-3 border-ink">
        {t.writing.map((item) => (
          <li key={item.title} className="border-ink border-dashed not-first:border-t-2">
            <ExternalLink
              href={item.link}
              newTabLabel={t.openInNewTab}
              className="group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_7rem_auto] items-center gap-x-6 gap-y-1 py-5"
            >
              <span className="text-xl md:text-2xl font-bold leading-snug underline-offset-4 decoration-3 group-hover:underline">
                {item.title}
              </span>
              <span className="max-md:row-start-2">{item.meta}</span>
              <ArrowUpRight
                className="size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
