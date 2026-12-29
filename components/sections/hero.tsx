import Image from "next/image";
import type { I18nDictionary } from "@/lib/i18n";

export default function Hero({ t }: { t: I18nDictionary }) {
  const [designer, builder] = t.hero.headline;

  return (
    <>
      <h1
        id="hero-heading"
        className="grid md:grid-cols-2 text-center text-[12.6vw] md:text-[min(6.9vw,8.5rem)] leading-none"
      >
        <span className="block">
          <span className="block pt-5 pb-4 md:pt-8 md:pb-6">{designer}</span>
          <span className="relative block h-[96vw] md:h-[min(52vw,75vh)] md:min-h-[28rem]">
            <Image
              src="/bouwplaat/martijn-plat.webp"
              alt={t.hero.flatAlt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain"
            />
          </span>
        </span>{" "}
        <span className="block border-ink border-dashed max-md:border-t-3 md:border-l-3">
          <span className="block pt-5 pb-4 md:pt-8 md:pb-6">{builder}</span>
          <span className="relative block h-[100vw] md:h-[min(52vw,75vh)] md:min-h-[28rem] bg-[#f5bf24]">
            <Image
              src="/bouwplaat/martijn-gebouwd-sneakers.webp"
              alt={t.hero.builtAlt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-bottom"
            />
          </span>
        </span>
      </h1>
      <div className="border-t-3 border-dashed border-ink">
        <p className="wrap py-12 md:py-16 text-[clamp(1.25rem,2.3vw,1.875rem)] leading-snug font-semibold text-pretty">
          {t.hero.intro}
        </p>
      </div>
    </>
  );
}
