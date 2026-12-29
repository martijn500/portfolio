import Image from "next/image";
import ExternalLink from "@/components/common/external-link";
import PaperNet from "@/components/common/paper-net";
import SectionHeading from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import type { I18nDictionary } from "@/lib/i18n";

export default function Life({ t }: { t: I18nDictionary }) {
  return (
    <div className="wrap pt-20 pb-24 md:pt-24 md:pb-32">
      <SectionHeading id="life-heading" className="text-paper">
        {t.hero.aboutLifeTitle}
      </SectionHeading>
      <PaperNet className="mt-20" faceClassName="bg-paper grid md:grid-cols-2">
        <div className="relative aspect-square bg-leaf overflow-hidden">
          <Image
            src="/bouwplaat/gezin-op-gymbank-sneakers.webp"
            alt={t.hero.lifePortraitAlt}
            fill
            sizes="(min-width: 768px) 600px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="fold-line flex flex-col justify-center p-6 py-8 md:p-9 md:py-10">
          <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.05]">
            {t.profileLife.role}
          </h3>
          <p className="mt-5 text-lg leading-relaxed">{t.profileLife.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {t.hero.lifeLinks.map((link) => (
              <Button key={link.title} asChild size="lg">
                <ExternalLink href={link.url} newTabLabel={t.openInNewTab}>
                  {link.title}
                </ExternalLink>
              </Button>
            ))}
          </div>
        </div>
      </PaperNet>
    </div>
  );
}
