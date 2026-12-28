import { Plus } from "lucide-react";
import PaperNet from "@/components/common/paper-net";
import CaseImage, { type OpenLightbox } from "@/components/sections/work/case-image";
import CasePeriod from "@/components/sections/work/case-period";
import type { CaseStudy } from "@/lib/i18n/types";
import type { I18nDictionary } from "@/lib/i18n";

type CaseNetProps = {
  t: I18nDictionary;
  case: CaseStudy;
  faceClassName: string;
  openLightbox: OpenLightbox;
};

export default function CaseNet({ t, case: item, faceClassName, openLightbox }: CaseNetProps) {
  const cover = item.images.length - 1;

  return (
    <PaperNet faceClassName={faceClassName} aria-labelledby={`case-${item.id}`}>
      <div data-case-images>
        <CaseImage
          images={item.images}
          index={cover}
          openLightbox={openLightbox}
          sizes="(min-width: 768px) 560px, 100vw"
          className="h-56 md:h-68"
        />
      </div>
      <div className="fold-line-top px-5 pt-6 pb-4 md:px-7">
        <p className="font-semibold">
          {item.client}, <CasePeriod start={item.startDate} end={item.endDate} />
        </p>
        <h3 id={`case-${item.id}`} className="mt-2 text-[clamp(1.5rem,2.3vw,2rem)] leading-none">
          {item.title}
        </h3>
        <p className="mt-3 leading-relaxed">{item.summary}</p>
        <details className="group mt-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden">
            <Plus
              className="size-5 shrink-0 transition-transform group-open:rotate-45"
              aria-hidden="true"
            />
            {t.caseDetails}
            <span className="sr-only">: {item.title}</span>
          </summary>
          <div className="space-y-5 pt-2 pb-4">
            {item.role && (
              <div>
                <h4 className="font-semibold">{t.roleLabel}</h4>
                <p className="mt-1 leading-relaxed">{item.role}</p>
              </div>
            )}
            {item.bullets && <CaseList title={t.contributionsLabel} items={item.bullets} />}
            <CaseList title={t.resultLabel} items={item.outcomes} />
          </div>
        </details>
      </div>
    </PaperNet>
  );
}

function CaseList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-1 list-disc space-y-1.5 pl-5 leading-snug">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
