"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Banner {
  id: string;
  image: string;
  title?: string;
  link?: string;
}

interface BannerCarouselProps {
  banners: Banner[];
}

const AUTOPLAY_MS = 3000;

export function BannerCarousel({ banners }: BannerCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = banners.length;

  const go = useCallback(
    (dir: number) => setCurrent((prev) => (prev + dir + count) % count),
    [count]
  );

  // Autoplay. Every <Image> stays mounted, so advancing only toggles
  // opacity/transform on the compositor — no re-decode, no jank.
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (count <= 1 || paused) return;
    timer.current = setInterval(
      () => setCurrent((p) => (p + 1) % count),
      AUTOPLAY_MS
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [count, paused]);

  if (!count) return null;

  return (
    <div
      className="relative w-full h-[300px] md:h-[500px] overflow-hidden rounded-2xl border border-border shadow-lg group bg-muted"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {banners.map((banner, i) => {
        const active = i === current;
        return (
          <motion.div
            key={banner.id}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: active ? 1 : 0 }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            style={{ pointerEvents: active ? "auto" : "none" }}
            aria-hidden={!active}
          >
            {/* Slow "Ken Burns" drift while the slide is on screen */}
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: active ? 1 : 1.12 }}
              transition={{
                duration: active ? AUTOPLAY_MS / 1000 + 1 : 0.9,
                ease: active ? "linear" : [0.4, 0, 0.2, 1],
              }}
            >
              <Image
                src={banner.image}
                alt={banner.title || "Banner"}
                fill
                priority={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, 60vw"
                quality={72}
                className="object-cover"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={banner.id + "-content"}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
                  className="absolute inset-0 flex flex-col justify-end p-8 md:p-14"
                >
                  {banner.title && (
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-md max-w-lg leading-tight">
                      {banner.title}
                    </h2>
                  )}
                  {banner.link && (
                    <a
                      href={banner.link}
                      className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:brightness-105 transition-all shadow-md w-fit"
                    >
                      Shop Now
                    </a>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      {count > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous banner"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/25 backdrop-blur-md text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/40 z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next banner"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/25 backdrop-blur-md text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/40 z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Progress dots — the active one fills over the dwell time */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to banner ${i + 1}`}
                className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300"
                style={{
                  width: i === current ? 28 : 6,
                  backgroundColor:
                    i === current ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.5)",
                }}
              >
                {i === current && (
                  <motion.span
                    key={`${current}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-white rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: paused ? "0%" : "100%" }}
                    transition={{
                      duration: paused ? 0 : AUTOPLAY_MS / 1000,
                      ease: "linear",
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
