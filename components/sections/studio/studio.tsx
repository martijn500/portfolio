import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ExternalLink from "@/components/common/external-link";
import PaperNet from "@/components/common/paper-net";
import SectionHeading from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import ApekooiCourt from "@/components/sections/studio/apekooi-court";
import type { I18nDictionary } from "@/lib/i18n";

const heading = "text-[clamp(1.625rem,3.8vw,3.25rem)] leading-[0.95]";
const text = "p-6 py-8 md:p-9 md:py-10 space-y-4 text-lg leading-relaxed";

export default function Studio({ t }: { t: I18nDictionary }) {
  const { studio } = t;
  const { game } = studio;

  return (
    <div className="wrap pt-20 pb-24 md:pt-24 md:pb-32">
      <SectionHeading id="studio-heading" className="text-paper">
        {studio.navLabel}
      </SectionHeading>

      <PaperNet
        className="mt-20"
        faceClassName="bg-paper grid md:grid-cols-2"
        aria-labelledby="apekooi-heading"
      >
        <ApekooiCourt />
        <div className={`${text} fold-line`}>
          <h3 id="apekooi-heading" className={heading}>
            {studio.title}
          </h3>
          <p>{studio.intro}</p>
          <p>{studio.story}</p>
          <Button asChild size="lg" className="mt-2">
            <ExternalLink href={studio.url} newTabLabel={t.openInNewTab}>
              {studio.visit}
              <ArrowUpRight aria-hidden="true" />
            </ExternalLink>
          </Button>
        </div>
      </PaperNet>

      <PaperNet
        className="mt-28"
        faceClassName="bg-[#ff6638] grid md:grid-cols-2"
        aria-labelledby="blunderbeest-heading"
      >
        <div className={text}>
          <h3 id="blunderbeest-heading" className={heading}>
            {game.title}
          </h3>
          <p className="font-medium">{game.lead}</p>
          <p className="font-medium">{game.status}.</p>
          <Button asChild size="lg" className="mt-2">
            <ExternalLink href={game.url} newTabLabel={t.openInNewTab}>
              {game.visit}
              <ArrowUpRight aria-hidden="true" />
            </ExternalLink>
          </Button>
        </div>
        <div className="fold-line sunburst flex items-center justify-center p-9">
          <Image
            src={game.scene.src}
            alt={game.scene.alt}
            width={640}
            height={640}
            sizes="380px"
            className="w-full max-w-[23.75rem] border-6 border-[#15101f]"
          />
        </div>
      </PaperNet>
    </div>
  );
}
