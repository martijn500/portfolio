import type { MetadataRoute } from "next";
import { PAPER_COLOR } from "@/lib/utils";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Martijn van der Wijst Portfolio",
    short_name: "Martijn",
    description:
      "Portfolio van Martijn van der Wijst - Tech Lead UX met focus op design systems, accessibility en design tokens.",
    start_url: "/",
    display: "standalone",
    background_color: PAPER_COLOR,
    theme_color: PAPER_COLOR,
    lang: "nl",
    icons: [
      {
        src: "/icon.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  };
}
