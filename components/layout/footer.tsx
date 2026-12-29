import Image from "next/image";
import ExternalLink from "@/components/common/external-link";
import SectionHeading from "@/components/ui/section-heading";
import type { I18nDictionary } from "@/lib/i18n";

export default function Footer({ t }: { t: I18nDictionary }) {
  const links = [
    { title: t.studio.title, url: t.studio.url },
    ...t.hero.workLinks.filter((link) => !link.url.startsWith("#")),
    { title: t.hero.ctaDivotion, url: "https://www.divotion.com/" },
  ];

  return (
    <div className="on-dark relative overflow-hidden bg-[#0a6b48] text-white md:min-h-[42vw] flex flex-col md:justify-end">
      <Image
        src="/bouwplaat/martijn-zwaait-sneakers.webp"
        alt={t.goodbye.alt}
        fill
        sizes="100vw"
        className="hidden md:block object-cover object-right"
      />
      <div className="wrap relative w-full pt-14 md:pb-12">
        <SectionHeading className="text-paper">{t.goodbye.title}</SectionHeading>
        <ul className="mt-6 flex flex-wrap gap-x-7 font-semibold">
          {links.map((link) => (
            <li key={link.url}>
              <ExternalLink
                href={link.url}
                newTabLabel={t.openInNewTab}
                className="inline-block py-2.5 underline underline-offset-4 hover:decoration-3"
              >
                {link.title}
              </ExternalLink>
            </li>
          ))}
        </ul>
        <p className="mt-2">
          © {new Date().getFullYear()} {t.profile.name}. {t.footerAllRights}
        </p>
      </div>
      <Image
        src="/bouwplaat/martijn-zwaait-mobiel-sneakers.webp"
        alt={t.goodbye.alt}
        width={1200}
        height={1490}
        sizes="100vw"
        className="md:hidden w-full mask-t-from-85% mask-t-to-100%"
      />
    </div>
  );
}
