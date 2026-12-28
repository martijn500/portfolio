import { i18n, type LangKey } from "@/lib/i18n";
import { createImageResponse } from "@/lib/opengraph-renderer";

export { size, contentType } from "@/lib/opengraph-renderer";
export const alt = "Martijn van der Wijst";

// Render at build time, so sharing a link never depends on a runtime fetch
export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(i18n).map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return createImageResponse(i18n[lang as LangKey] ?? i18n.en);
}
