import Image from "next/image";
import type { ImageAsset } from "@/types/content";

interface IllustrativeImageProps {
  image: ImageAsset;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function IllustrativeImage({
  image,
  className = "",
  imageClassName = "",
  priority = false,
}: IllustrativeImageProps) {
  return (
    <figure className={"relative isolate overflow-hidden rounded-[var(--radius-media)] " + className} data-aos="fade">
      <Image
        alt={image.alt}
        className={"object-cover " + imageClassName}
        fill
        priority={priority}
        sizes={image.sizes ?? "100vw"}
        src={image.src}
      />
      {image.caption ? (
        <figcaption className="type-ui absolute bottom-3 left-3 right-3 z-10 rounded-[var(--radius-badge)] bg-brand-dark/85 px-3 py-2 font-semibold tracking-[0.04em] text-brand-white">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}


