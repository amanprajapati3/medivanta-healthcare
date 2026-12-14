"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

export default function GallerySection() {
  const data = site.gallery;
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const visibleImages =
    activeCategory === "all"
      ? data.images
      : data.images.filter((image) => image.category === activeCategory);
  const selectedImage =
    selectedIndex === null ? null : visibleImages[selectedIndex] ?? null;

  const updateMobileSlideIndex = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track || visibleImages.length <= 1) {
      setActiveSlideIndex(0);
      return;
    }

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      setActiveSlideIndex(0);
      return;
    }

    const progress = track.scrollLeft / maxScroll;
    const nextIndex = Math.round(progress * (visibleImages.length - 1));
    setActiveSlideIndex(
      Math.min(Math.max(nextIndex, 0), visibleImages.length - 1),
    );
  }, [visibleImages.length]);

  useEffect(() => {
    setActiveSlideIndex(0);
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
    requestAnimationFrame(updateMobileSlideIndex);
  }, [activeCategory, updateMobileSlideIndex]);

  useEffect(() => {
    window.addEventListener("resize", updateMobileSlideIndex);
    return () => window.removeEventListener("resize", updateMobileSlideIndex);
  }, [updateMobileSlideIndex]);

  const scrollToMobileSlide = (index: number) => {
    const track = mobileTrackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;

    const targetLeft =
      slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    setActiveSlideIndex(index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % visibleImages.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + visibleImages.length) % visibleImages.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, visibleImages.length]);

  const showImage = (direction: -1 | 1) => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + direction + visibleImages.length) % visibleImages.length,
    );
  };

  return (
    <section className="relative overflow-hidden bg-white py-8 md:py-12">
      <div className="pointer-events-none absolute -right-24 top-14 h-80 w-80 rounded-full bg-[#E4EEFF]/75 blur-3xl" />
      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="inline-flex rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#1D6BFF]">
              {data.badge}
            </span>
            <h2 className="mt-4 text-[30px] font-extrabold leading-tight tracking-tight text-[#0B2A6F] sm:text-[38px]">
              {data.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        <div
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Gallery categories"
        >
          {data.categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category.id);
                  setSelectedIndex(null);
                }}
                className={`rounded-full border px-5 py-2 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  isActive
                    ? "border-[#0B2A6F] bg-[#0B2A6F] text-white shadow-[0_8px_18px_rgba(11,42,111,0.2)]"
                    : "border-[#DCE7F7] bg-[#F3F7FF] text-[#31517F] hover:border-[#9DBEFF] hover:bg-[#E6EFFF] hover:text-[#0B2A6F]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Mobile (< sm): full-size horizontal touch-scroll carousel */}
        <div
          ref={mobileTrackRef}
          onScroll={updateMobileSlideIndex}
          className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden"
          aria-label="Gallery slides"
        >
          {visibleImages.map((image, index) => (
            <div
              key={image.id}
              className="w-[84vw] max-w-[360px] shrink-0 snap-center"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image: ${image.alt}`}
                className="group relative block aspect-[1.42/1] w-full overflow-hidden rounded-[18px] bg-[#EAF2FF] text-left shadow-[0_8px_22px_rgba(11,42,111,0.09)] ring-1 ring-[#DCE7F7] transition-all duration-300"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="84vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#061846]/65 via-[#061846]/5 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
                <span className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                  <span className="font-heading text-[13px] font-semibold leading-snug">
                    {image.alt}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <ImageIcon aria-hidden="true" className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic mobile pagination dots */}
        {visibleImages.length > 1 && (
          <div
            className="mt-3 flex items-center justify-center gap-2 sm:hidden"
            role="tablist"
            aria-label="Gallery image indicators"
          >
            {visibleImages.map((image, index) => {
              const isActive = activeSlideIndex === index;
              return (
                <button
                  key={image.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to image ${index + 1}: ${image.alt}`}
                  onClick={() => scrollToMobileSlide(index)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[#1D6BFF]"
                      : "w-2.5 bg-[#C5D8FF] hover:bg-[#8FB3FF]"
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Tablet & Desktop (sm+): original grid layout unchanged */}
        <div className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {visibleImages.map((image, index) => (
            <ScrollReveal key={image.id} direction="up" delay={index * 50}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image: ${image.alt}`}
                className="group relative block aspect-[1.42/1] w-full overflow-hidden rounded-[18px] bg-[#EAF2FF] text-left shadow-[0_8px_22px_rgba(11,42,111,0.09)] ring-1 ring-[#DCE7F7] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(11,42,111,0.18)]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#061846]/65 via-[#061846]/5 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
                <span className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white sm:bottom-4 sm:left-4">
                  <span className="font-heading text-[12px] font-semibold leading-snug sm:text-[14px]">
                    {image.alt}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <ImageIcon aria-hidden="true" className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {selectedImage && selectedIndex !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default bg-[#06132E]/90 backdrop-blur-sm"
            aria-label="Close gallery image"
            onClick={() => setSelectedIndex(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.alt}
            className="relative z-10 w-full max-w-[1000px] overflow-hidden rounded-[20px] border border-white/15 bg-[#0A1D43] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.45)] sm:p-4"
          >
            <div className="relative h-[58vh] min-h-[260px] max-h-[690px] w-full overflow-hidden rounded-[14px] bg-[#06132E] sm:h-[70vh]">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 1000px"
                className="object-contain"
                priority
              />
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image viewer"
                className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#06132E]/70 text-white ring-1 ring-white/30 transition-all hover:scale-105 hover:bg-white hover:text-[#0B2A6F]"
              >
                <X aria-hidden="true" className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => showImage(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#06132E]/70 text-white ring-1 ring-white/30 transition-all hover:scale-105 hover:bg-white hover:text-[#0B2A6F] sm:left-5 sm:h-12 sm:w-12"
              >
                <ChevronLeft aria-hidden="true" className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => showImage(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#06132E]/70 text-white ring-1 ring-white/30 transition-all hover:scale-105 hover:bg-white hover:text-[#0B2A6F] sm:right-5 sm:h-12 sm:w-12"
              >
                <ChevronRight aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
            <p className="px-2 pb-1 pt-3 text-center text-[13px] font-medium text-white/90 sm:text-[15px]">
              {selectedImage.alt}
              <span className="ml-2 text-white/60">
                {selectedIndex + 1} / {visibleImages.length}
              </span>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}