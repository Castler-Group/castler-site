"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useFrameRatio } from "@/lib/useFrameRatio";
import { FullRenderImage, shapeMatches } from "./FullRenderImage";
import { ProjectImage } from "./ProjectImage";

// The frame is 4:3 below `sm` and 16:10 from `sm` up.
const DESKTOP_FRAME_RATIO = 16 / 10;

export function ParallaxImage({
  slug,
  title,
  image,
  dimensions,
  className,
}: {
  slug: string;
  title: string;
  image?: string;
  dimensions?: { width: number; height: number };
  className?: string;
}) {
  const [ref, frameRatio] = useFrameRatio<HTMLDivElement>();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const imageRatio = dimensions && dimensions.width / dimensions.height;

  // A render shaped like the frame keeps the gentle parallax drift. One that
  // isn't is shown whole and still: drifting it would push part of it out of view.
  const drifts =
    !image ||
    (frameRatio === undefined
      ? shapeMatches(imageRatio, DESKTOP_FRAME_RATIO)
      : shapeMatches(imageRatio, frameRatio));

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      {drifts ? (
        <motion.div style={{ y }} className="absolute inset-x-0 -top-[8%] h-[116%]">
          <ProjectImage slug={slug} title={title} image={image} priority className="h-full w-full" />
        </motion.div>
      ) : (
        <div className="absolute inset-0">
          <FullRenderImage
            src={image!}
            alt={title}
            priority
            imageRatio={imageRatio}
            frameRatio={frameRatio}
            desktopFrameRatio={DESKTOP_FRAME_RATIO}
          />
        </div>
      )}
    </div>
  );
}
