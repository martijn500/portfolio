import Image from "next/image";
import type { ImageItem } from "@/components/ui/lightbox";
import { cn } from "@/lib/utils";

export type OpenLightbox = (images: ImageItem[], index: number, group: Element | null) => void;

type CaseImageProps = {
  images: ImageItem[];
  index: number;
  sizes: string;
  className?: string;
  openLightbox: OpenLightbox;
};

/** Thumbnail that opens the lightbox. Siblings share the closest [data-case-images] element. */
export default function CaseImage({
  images,
  index,
  sizes,
  className,
  openLightbox,
}: CaseImageProps) {
  return (
    <button
      type="button"
      data-case-image
      onClick={(event) =>
        openLightbox(images, index, event.currentTarget.closest("[data-case-images]"))
      }
      className={cn(
        "group relative block w-full overflow-hidden bg-white cursor-zoom-in",
        className
      )}
    >
      <Image
        src={images[index].src}
        alt={images[index].alt}
        fill
        sizes={sizes}
        className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </button>
  );
}
