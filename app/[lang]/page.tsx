import type { Metadata } from "next";
import PageLayout from "@/components/layout/page-layout";
import { i18n, type LangKey } from "@/lib/i18n";
import { SITE_URL, OG_IMAGE_VERSION, langPath } from "@/lib/constants";
import buildJsonLdFor from "@/lib/seo";
import CutLine from "@/components/common/cut-line";
import Hero from "@/components/sections/hero";
import Studio from "@/components/sections/studio/studio";
import Work from "@/components/sections/work/work";
import DesignPhilosophy from "@/components/sections/design-philosophy";
import Community from "@/components/sections/community";
import Life from "@/components/sections/life";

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
      canonical: `${SITE_URL}${langPath(validLang)}`,
      languages: {
        nl: `${SITE_URL}${langPath("nl")}`,
        en: `${SITE_URL}${langPath("en")}`,
        "x-default": `${SITE_URL}${langPath("nl")}`,
      },
    },
    openGraph: {
      title: t.seo.title,
      description: t.seo.description,
      url: `${SITE_URL}${langPath(validLang)}`,
      siteName: t.profile.name,
      locale: t.seo.locale,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/${validLang}/opengraph-image?v=${imageVersion}`,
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
          url: `${SITE_URL}/${validLang}/opengraph-image?v=${imageVersion}`,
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
        <section id="hero" aria-labelledby="hero-heading">
          <Hero t={t} />
        </section>

        <CutLine />

        <section
          id="studio"
          className="cutting-mat bg-mat text-white scroll-mt-16"
          aria-labelledby="studio-heading"
        >
          <Studio t={t} />
        </section>

        <section
          id="featured"
          className="cutting-mat bg-ink text-white scroll-mt-16"
          aria-labelledby="work-heading"
        >
          <Work t={t} />
        </section>

        <section id="philosophy" className="scroll-mt-16" aria-labelledby="philosophy-heading">
          <DesignPhilosophy t={t} />
        </section>

        <section
          id="community"
          className="bg-leaf scroll-mt-16"
          aria-labelledby="community-heading"
        >
          <Community t={t} />
        </section>

        <section
          id="about-life"
          className="cutting-mat bg-mat text-white scroll-mt-16"
          aria-labelledby="life-heading"
        >
          <Life t={t} />
        </section>
      </PageLayout>
    </>
  );
}
