import type { Metadata } from "next";
import Image from "next/image";
import PageLayout from "@/components/layout/page-layout";
import { i18n, type LangKey } from "@/lib/i18n";
import { SITE_URL, OG_IMAGE_VERSION } from "@/lib/constants";
import buildJsonLdFor from "@/lib/seo";
import Hero from "@/components/sections/hero";
import Work from "@/components/sections/work/work";
import DesignPhilosophy from "@/components/sections/design-philosophy";
import Community from "@/components/sections/community";
import Principles from "@/components/sections/principles";
import Footer from "@/components/layout/footer";
import DecorativeStripes from "@/components/common/decorative-stripes";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const validLang = (["en", "nl"] as const).includes(lang as any) ? (lang as LangKey) : "en";
  const t = i18n[validLang];
  const imageVersion = OG_IMAGE_VERSION;

  return {
    title: t.seo.title,
    description: t.seo.description,
    alternates: {
      canonical: `${SITE_URL}/${validLang}`,
      languages: {
        nl: `${SITE_URL}/nl`,
        en: `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title: t.seo.title,
      description: t.seo.description,
      url: `${SITE_URL}/${validLang}`,
      siteName: t.profile.name,
      locale: t.seo.locale,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/${validLang}/opengraph-image.png?v=${imageVersion}`,
          width: 1200,
          height: 630,
          alt: t.seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.title,
      description: t.seo.description,
      images: [
        {
          url: `${SITE_URL}/${validLang}/opengraph-image.png?v=${imageVersion}`,
          width: 1200,
          height: 630,
          alt: t.seo.title,
        },
      ],
    },
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const validLang = (["en", "nl"] as const).includes(lang as any) ? (lang as LangKey) : "en";
  const t = i18n[validLang];
  const jsonLd = JSON.stringify(buildJsonLdFor(t));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageLayout t={t}>
        <section
          id="hero"
          className="border-b-8 border-foreground dark:border-foreground/30 bg-card lg:px-12 lg:pb-12"
          aria-labelledby="hero-heading"
        >
          <Hero
            t={t}
            workImage={
              <Image
                src="/martijn-portrait-work.png"
                alt={`${t.profile.name} professional portrait`}
                fill
                priority
                loading="eager"
                sizes="(min-width: 1024px) 388px, 100vw"
                className="object-contain object-bottom"
              />
            }
            lifeImage={
              <Image
                src="/martijn-portrait-life.png"
                alt={`${t.profile.name} personal portrait`}
                fill
                priority
                loading="eager"
                sizes="(min-width: 1024px) 388px, 100vw"
                className="object-contain object-bottom"
              />
            }
          />
        </section>

        <section id="philosophy" aria-labelledby="philosophy-heading">
          <DecorativeStripes />
          <div className="py-10 sm:py-14 lg:py-20">
            <DesignPhilosophy t={t} />
          </div>
          <DecorativeStripes />
        </section>

        <section
          id="featured"
          className="pt-10 md:pt-14 lg:pt-20 border-t-8 border-b-8 border-foreground dark:border-foreground/30 bg-background"
          aria-labelledby="work-heading"
        >
          <Work t={t} />
        </section>

        <section id="principles" aria-labelledby="principles-heading">
          <DecorativeStripes />
          <div className="py-10 sm:py-14 lg:py-20">
            <Principles t={t} />
          </div>
          <DecorativeStripes />
        </section>

        <section
          id="community"
          className="py-10 md:py-14 lg:py-20 border-t-8 border-foreground dark:border-foreground/30 bg-background"
          aria-labelledby="community-heading"
        >
          <Community t={t} />
        </section>

        <footer
          className="bg-card border-t-8 border-foreground dark:border-foreground/30"
          role="contentinfo"
        >
          <Footer t={t} />
        </footer>
      </PageLayout>
    </>
  );
}
