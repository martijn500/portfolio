"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import SectionHeading from "@/components/ui/section-heading";
import type { ImageItem } from "@/components/ui/lightbox";
import type { OpenLightbox } from "@/components/sections/work/case-image";
import CaseNet from "@/components/sections/work/case-net";
import ExternalLink from "@/components/common/external-link";
import type { I18nDictionary } from "@/lib/i18n";

const Lightbox = dynamic(() => import("@/components/ui/lightbox"), {
  ssr: false,
});

type LightboxState = { images: ImageItem[]; index: number; rects: DOMRect[] };

export default function Work({ t }: { t: I18nDictionary }) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  // The thumbnail positions let the lightbox grow out of, and shrink back into, each image
  const openLightbox: OpenLightbox = (images, index, group) => {
    const thumbnails = Array.from(group?.querySelectorAll("[data-case-image]") ?? []);
    setLightbox({ images, index, rects: thumbnails.map((node) => node.getBoundingClientRect()) });
  };

  return (
    <div className="wrap pt-20 pb-24 md:pt-24 md:pb-32">
      <SectionHeading id="work-heading" className="text-paper">
        {t.workTitle}
      </SectionHeading>
      <p className="mt-5 text-xl leading-normal">
        {t.workIntro.before}{" "}
        <ExternalLink
          href="https://www.divotion.com/"
          newTabLabel={t.openInNewTab}
          className="font-semibold underline underline-offset-4 hover:decoration-3"
        >
          {t.workIntro.link}
        </ExternalLink>
        {t.workIntro.after}
      </p>
      <div className="mt-20 grid md:grid-cols-2 gap-x-20 gap-y-24 has-[details[open]]:items-start">
        {t.cases.map((item, index) => (
          <CaseNet
            key={item.id}
            t={t}
            case={item}
            // Checkerboard of green and yellow sheets
            faceClassName={index % 4 === 0 || index % 4 === 3 ? "bg-leaf" : "bg-paper"}
            openLightbox={openLightbox}
          />
        ))}
      </div>
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          thumbnailRects={lightbox.rects}
        />
      )}
    </div>
  );
}
