import Image from "next/image";

const TOLERANCE = 0.12;

/** True when a render is close enough to its frame's shape that filling the
 *  frame trims only a sliver off one axis. */
export function shapeMatches(imageRatio: number | undefined, frameRatio: number) {
  return imageRatio !== undefined && Math.abs(imageRatio / frameRatio - 1) <= TOLERANCE;
}

/**
 * Fills a frame without changing the frame. A render shaped like the frame
 * fills it edge to edge, exactly as before. Any other shape is shown whole
 * (`object-contain`) with a blurred, enlarged copy of itself filling the rest,
 * instead of being sliced to a strip — a landscape render in a tall phone frame,
 * or a portrait render in a wide one.
 *
 * `frameRatio` is the measured shape of the frame. Until it is known (server
 * render, first paint) `desktopFrameRatio` stands in for the usual desktop
 * frame, so the common case doesn't jump when the measurement arrives.
 * An editor-set `objectPosition` means someone chose a crop on purpose, so that
 * is honoured instead.
 */
export function FullRenderImage({
  src,
  alt,
  priority,
  objectPosition,
  imageRatio,
  frameRatio,
  desktopFrameRatio,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  objectPosition?: string;
  imageRatio?: number;
  frameRatio?: number;
  desktopFrameRatio: number;
}) {
  const sizes = "(min-width: 1024px) 60vw, 100vw";

  if (objectPosition) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-ink">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover"
          style={{ objectPosition }}
          sizes={sizes}
        />
      </div>
    );
  }

  // A tiny copy straight from Sanity's CDN for the soft fill: it only has to be
  // a smear of colour, so it shouldn't wait on (or fail with) the full-size image.
  const backdrop = src.includes("cdn.sanity.io") ? `${src.split("?")[0]}?w=64&q=40&auto=format` : src;

  const fit =
    frameRatio !== undefined
      ? shapeMatches(imageRatio, frameRatio)
        ? "object-cover"
        : "object-contain"
      : shapeMatches(imageRatio, desktopFrameRatio)
        ? "object-contain sm:object-cover"
        : "object-contain";

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink">
      <Image src={backdrop} alt="" aria-hidden fill unoptimized className="scale-110 object-cover blur-2xl" />
      <Image src={src} alt={alt} fill priority={priority} className={fit} sizes={sizes} />
    </div>
  );
}
