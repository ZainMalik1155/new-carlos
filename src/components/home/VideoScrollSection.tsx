import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Cinematic full-width timelapse section.
 * - Clean video, NO dark/gradient overlay
 * - Scroll-driven text reveals
 * - Strong text-shadow + subtle stroke for readability over busy footage
 */
const VideoScrollSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Eyebrow: appears early, fades a bit before center
  const eyebrowOpacity = useTransform(scrollYProgress, [0.1, 0.25, 0.55, 0.7], [0, 1, 1, 0]);
  const eyebrowY = useTransform(scrollYProgress, [0.1, 0.25], [30, 0]);

  // Hero headline: fades in / out around mid-scroll
  const headlineOpacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
  const headlineY = useTransform(scrollYProgress, [0.2, 0.4], [60, 0]);
  const headlineScale = useTransform(scrollYProgress, [0.2, 0.5], [0.95, 1]);

  // Sub copy: appears after headline, lingers
  const subOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.7, 0.85], [0, 1, 1, 0]);
  const subY = useTransform(scrollYProgress, [0.35, 0.5], [40, 0]);

  // Subtle parallax on video (gentle scale)
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  // Text shadow for readability without overlay
  const heavyShadow =
    "0 2px 12px rgba(0,0,0,0.85), 0 4px 24px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.9)";
  const lightShadow = "0 2px 10px rgba(0,0,0,0.75), 0 1px 3px rgba(0,0,0,0.85)";

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[140vh] md:h-[160vh] bg-background"
      aria-label="Roofing transformation timelapse"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Clean full-width video — NO overlay */}
        <motion.div className="absolute inset-0" style={{ scale: videoScale }}>
          <video
            className="w-full h-full object-cover"
            src="/timelapse-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        </motion.div>

        {/* Text positioned in less-busy areas: top-left eyebrow, center headline, bottom-right sub */}
        <div className="relative z-10 h-full w-full">
          {/* Top-left eyebrow */}
          <motion.div
            style={{ opacity: eyebrowOpacity, y: eyebrowY }}
            className="absolute top-8 md:top-12 left-6 md:left-16"
          >
            <span
              className="inline-flex items-center gap-3 font-heading text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-white"
              style={{ textShadow: lightShadow }}
            >
              <span className="w-10 h-[2px] bg-primary" />
              Watch The Transformation
            </span>
          </motion.div>

          {/* Center hero headline */}
          <motion.div
            style={{ opacity: headlineOpacity, y: headlineY, scale: headlineScale }}
            className="absolute inset-0 flex items-center justify-center px-6"
          >
            <h2
              className="font-heading text-5xl md:text-8xl lg:text-9xl font-black text-white text-center leading-[0.9] tracking-tight max-w-6xl"
              style={{
                textShadow: heavyShadow,
                WebkitTextStroke: "1px rgba(0,0,0,0.35)",
              }}
            >
              FROM DAMAGE<br />
              TO <span className="text-primary">PERFECTION</span>
            </h2>
          </motion.div>

          {/* Bottom-right sub copy */}
          <motion.div
            style={{ opacity: subOpacity, y: subY }}
            className="absolute bottom-10 md:bottom-16 right-6 md:right-16 max-w-md text-right"
          >
            <p
              className="font-heading text-base md:text-xl font-bold text-white leading-relaxed"
              style={{ textShadow: lightShadow }}
            >
              Built with precision.<br />
              Crafted by California's most trusted roofers.
            </p>
            <div className="mt-4 flex justify-end">
              <span
                className="font-heading text-xs md:text-sm font-bold uppercase tracking-widest text-primary"
                style={{ textShadow: lightShadow }}
              >
                Premier Roofing Solutions —
                <span className="text-white ml-2">Since 2004</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoScrollSection;
