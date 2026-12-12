"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, X } from "lucide-react";
import { site } from "@/data";

const buttonIcons: Record<string, React.ReactNode> = {
  "arrow-right": <ArrowRight className="h-4 w-4" />,
  play: <Play className="h-4 w-4 fill-current" />,
};

type EmbedSource =
  | { type: "youtube"; src: string }
  | { type: "vimeo"; src: string }
  | { type: "video"; src: string };

function resolveVideoSource(url: string): EmbedSource {
  const trimmed = url.trim();

  // YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      type: "youtube",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "vimeo",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Local path (/...) or direct online video file (.mp4, .webm, .ogg, .mov)
  return { type: "video", src: trimmed };
}

export default function Banner() {
  const slide = site.banner[0];
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const videoUrl =
    slide && "videoUrl" in slide && typeof slide.videoUrl === "string"
      ? slide.videoUrl
      : "";

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!isVideoOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoOpen]);

  if (!slide) return null;

  const resolvedVideo = videoUrl ? resolveVideoSource(videoUrl) : null;

  const lineReveal = (delayMs: number, distancePx = 22): React.CSSProperties => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translate3d(0, 0, 0)" : `translate3d(0, ${distancePx}px, 0)`,
    transitionProperty: "opacity, transform",
    transitionDuration: "650ms",
    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    transitionDelay: `${delayMs}ms`,
    willChange: "opacity, transform",
  });

  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0A1F5C]">
        <Image
          src={slide.bgImageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F5C]/90 via-[#0A1F5C]/75 to-[#0A1F5C]/55 lg:from-[#0A1F5C]/95 lg:via-[#0A1F5C]/60 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A1F5C]/60 to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-[1300px] items-center px-4 pb-32 pt-32 sm:min-h-[680px] sm:px-6 sm:pb-36 sm:pt-36 lg:min-h-[700px] lg:px-8 lg:pb-44 lg:pt-40">
          <div className="max-w-[620px]">
            {slide.badge && (
              <span
                style={lineReveal(60, 14)}
                className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[14px] font-medium text-white backdrop-blur-sm sm:text-[15px]"
              >
                {slide.badge}
              </span>
            )}

            <h1 className="mt-6 text-[44px] font-extrabold leading-[1.1] tracking-tight sm:text-[58px] lg:text-[70px]">
              <span
                style={lineReveal(160, 26)}
                className="block bg-gradient-to-r from-[#B9CFFF] to-white bg-clip-text text-transparent"
              >
                {slide.title}
              </span>
              {slide.highlightedTitle && (
                <span
                  style={lineReveal(270, 26)}
                  className="mt-1 block bg-gradient-to-r from-[#B9CFFF] to-white bg-clip-text text-transparent"
                >
                  {slide.highlightedTitle}
                </span>
              )}
            </h1>

            <p
              style={lineReveal(380, 20)}
              className="mt-6 max-w-[520px] text-[18px] leading-[1.6] text-white/90 sm:text-[20px]"
            >
              {slide.desc}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {slide.buttons.map((btn, idx) => {
                const primary = btn.variant === "primary";
                const buttonClasses = `inline-flex cursor-pointer h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-[16px] font-semibold text-white transition-all duration-300 sm:h-[56px] sm:px-8 ${
                  primary
                    ? "bg-[#1D6BFF] shadow-[0_10px_30px_rgba(29,107,255,0.45)] hover:-translate-y-0.5 hover:bg-[#0F58E6]"
                    : "border border-white/20 bg-white/10 backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/20"
                }`;

                if (btn.icon === "play" && resolvedVideo) {
                  return (
                    <div key={btn.label} style={lineReveal(480 + idx * 100, 18)}>
                      <button
                        type="button"
                        onClick={() => setIsVideoOpen(true)}
                        className={buttonClasses}
                      >
                        {btn.label}
                        {buttonIcons[btn.icon]}
                      </button>
                    </div>
                  );
                }

                return (
                  <div key={btn.label} style={lineReveal(480 + idx * 100, 18)}>
                    <Link href={btn.href} className={buttonClasses}>
                      {btn.label}
                      {"icon" in btn && btn.icon ? buttonIcons[btn.icon] : null}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute -bottom-px left-0 z-10 h-[68px] w-full sm:h-[96px] lg:h-[120px]"
        >
          <path
            d="M0 120C75 120 115 96 165 56C205 24 240 16 300 16H1140C1200 16 1235 24 1275 56C1325 96 1365 120 1440 120Z"
            fill="#FFFFFF"
          />
        </svg>
      </section>

      {isVideoOpen && resolvedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Banner Video"
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#061338] shadow-2xl ring-1 ring-white/15"
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video modal"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white transition hover:bg-black/90 sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-video w-full bg-black">
              {resolvedVideo.type === "video" ? (
                <video
                  key={resolvedVideo.src}
                  src={resolvedVideo.src}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              ) : (
                <iframe
                  key={resolvedVideo.src}
                  src={resolvedVideo.src}
                  title="Banner Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}