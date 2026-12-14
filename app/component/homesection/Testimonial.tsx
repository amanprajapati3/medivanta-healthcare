"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#1D6BFF]">
      {children}
    </span>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#0B2A6F] sm:text-[40px] lg:text-[44px] ${className}`}
    >
      {children}
    </h2>
  );
}

export default function Testimonial({
  layout = "home",
}: {
  layout?: "home" | "page";
} = {}) {
  const data = site.testimonial;
  const items = data.testimonialItems;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const isPage = layout === "page";

  const getPerView = () => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  const getPageCount = () => {
    if (!isPage) return items.length;
    const perView = getPerView();
    return Math.max(1, Math.ceil(items.length / perView));
  };

  const goTo = useCallback((index: number) => {
    const el = trackRef.current;
    if (!el) return;
    if (isPage) {
      const perView = getPerView();
      const target = Math.min(index * perView, items.length - 1);
      const child = el.children[target] as HTMLElement | undefined;
      if (child) el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
      return;
    }
    const child = el.children[index] as HTMLElement | undefined;
    if (child) el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
  }, [isPage, items.length]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const cardWidth = (first?.offsetWidth ?? 320) + 24;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) return el.scrollTo({ left: 0, behavior: "smooth" });
    if (dir === -1 && atStart)
      return el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    let nearest = 0;
    let min = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const d = Math.abs((c as HTMLElement).offsetLeft - el.scrollLeft);
      if (d < min) {
        min = d;
        nearest = i;
      }
    });
    if (isPage) {
      const perView = getPerView();
      setActive(Math.min(Math.floor(nearest / perView), getPageCount() - 1));
    } else {
      setActive(nearest);
    }
  };

  const arrowClass =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1D6BFF] shadow-[0_8px_24px_rgba(30,80,180,0.18)] ring-1 ring-[#E3ECFA] transition-all duration-300 hover:scale-110 hover:bg-[#1D6BFF] hover:text-white sm:flex";
  const pageCount = getPageCount();

  return (
    <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] bg-gradient-to-br from-[#EAF2FF] to-white px-4 py-10 shadow-[0_20px_60px_rgba(30,80,180,0.1)] ring-1 ring-[#E3ECFA] sm:px-16 sm:py-12">
          <ScrollReveal direction="up">
            <div className="text-center">
              {"badge" in data && data.badge && (
                <SectionBadge>{String(data.badge)}</SectionBadge>
              )}
              <SectionTitle className="mt-4 text-[30px] sm:text-[36px] lg:text-[38px]">
                {data.title}
              </SectionTitle>
              <p className="mt-3 text-[16px] text-slate-600 sm:text-[18px]">
                {data.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="relative mt-9">
            {!isPage && (<button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous testimonial"
              className={`${arrowClass} -left-4 sm:-left-12`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>)}
            {!isPage && (<button
              type="button"
              onClick={() => step(1)}
              aria-label="Next testimonial"
              className={`${arrowClass} -right-4 sm:-right-12`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>)}

            <div
              ref={trackRef}
              onScroll={onScroll}
              className={isPage
                ? "relative flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-clip scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3"
                : "relative flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-clip scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}
            >
              {items.map((t, index) => (
                <ScrollReveal
                  key={t.id}
                  direction="up"
                  delay={index * 90}
                  distance={24}
                  duration={550}
                  className={isPage
                    ? "h-auto shrink-0 basis-full snap-start md:basis-auto"
                    : "h-auto shrink-0 basis-full snap-start md:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]"}
                >
                  <article className="group flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,80,180,0.08)] ring-1 ring-[#E3ECFA] transition-all duration-300  hover:shadow-[0_22px_45px_rgba(29,107,255,0.18)]">
                    <div>
                      <Quote className="h-7 w-7 fill-[#BBD3FF] text-[#BBD3FF] transition-colors duration-300 group-hover:fill-[#1D6BFF] group-hover:text-[#1D6BFF]" />
                      <p className="mt-3 text-[17px] leading-[1.65] text-slate-700">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Image
                          src={t.image}
                          alt={t.name}
                          width={52}
                          height={52}
                          className="h-[52px] w-[52px] rounded-full object-cover ring-2 ring-[#DCE9FF]"
                        />
                        <div className="flex flex-col">
                          <span className="font-heading text-[16px] font-bold text-[#0B2A6F]">
                            {t.name}
                          </span>
                          <span className="text-[14px] text-slate-500">
                            {t.role}
                          </span>
                        </div>
                      </div>
                      <div
                        className="flex shrink-0 gap-0.5"
                        aria-label={`${t.rating} stars`}
                      >
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-[#FFB800] text-[#FFB800]"
                          />
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className={isPage ? "mt-5 flex items-center justify-center gap-2 md:hidden" : "mt-5 flex items-center justify-center gap-2"}>
              {Array.from({ length: pageCount }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active === i
                      ? "w-7 bg-[#1D6BFF]"
                      : "w-2.5 bg-[#BBD3FF] hover:bg-[#8DB8FF]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}