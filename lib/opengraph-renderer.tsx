import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { I18nDictionary } from "@/lib/i18n";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function createImageResponse(t: I18nDictionary) {
  const image = await readFile(join(process.cwd(), "public/bouwplaat/og.jpg"));
  const src = `data:image/jpeg;base64,${image.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#ffc905",
          color: "#0c2e20",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "692px",
            paddingLeft: "64px",
            borderRight: "4px dashed #0c2e20",
          }}
        >
          {t.hero.headline.map((line) => (
            <div
              key={line}
              style={{ display: "flex", fontSize: "118px", lineHeight: 1, letterSpacing: "-5px" }}
            >
              {line}
            </div>
          ))}
          <div style={{ display: "flex", fontSize: "34px", marginTop: "40px" }}>
            {t.profile.name}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width="508" height="630" />
      </div>
    ),
    size
  );
}

export default createImageResponse;
