"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  Activity,
  Ambulance,
  ArrowRight,
  Bed,
  FlaskConical,
  HeartPulse,
  Pill,
  Plus,
  Scan,
} from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  scan: Scan,
  "heart-pulse": HeartPulse,
  activity: Activity,
  "flask-conical": FlaskConical,
  ambulance: Ambulance,
  bed: Bed,
  pill: Pill,
  accessibility: Accessibility,
};

function MedicalIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name];
  if (!Icon) return null;
  return <Icon className={className} />;
}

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

function MedicalButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#1D6BFF] px-7 text-[16px] font-semibold text-white shadow-[0_10px_30px_rgba(29,107,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0F58E6]"
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

type FacilityCategory = {
  id: string;
  icon: string;
  title: string;
  href?: string;
  slug?: string;
  image?: string;
  description?: string;
};

export default function Facilities({
  layout = "home",
}: {
  layout?: "home" | "page";
} = {}) {
  const data = site.facilities;
  const categoriesAll = data.categories as FacilityCategory[];
  const categories =
    layout === "home"
      ? categoriesAll.slice(0, data.homeCount ?? categoriesAll.length)
      : categoriesAll;
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el || categories.length === 0) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const index = Math.round(ratio * (categories.length - 1));
    setActiveIndex(Math.min(Math.max(index, 0), categories.length - 1));
  }, [categories.length]);

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [handleScroll]);

  const scrollToSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    const targetLeft =
      card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    setActiveIndex(index);
  };

  const getHref = (cat: FacilityCategory) =>
    cat.slug || cat.href || "/facilities";

  if (layout === "page") {
    return (
      <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
              <SectionBadge>{data.badge}</SectionBadge>
              <SectionTitle className="mt-4 text-[30px] sm:text-[36px] lg:text-[38px]">
                {data.title}
              </SectionTitle>
              <p className="mt-4 text-[16px] leading-relaxed text-slate-600 sm:text-[18px]">
                {data.description}
              </p>
            </div>
          </ScrollReveal>

          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
          >
            {categories.map((cat, index) => (
              <ScrollReveal
                key={cat.id}
                direction="up"
                delay={index * 80}
                distance={25}
                duration={550}
                className="h-full shrink-0 basis-[86%] snap-center sm:basis-auto"
              >
                <Link
                  href={getHref(cat)}
                  className="group/card relative flex h-full min-h-[410px] flex-col overflow-hidden rounded-[22px] border border-[#E2EAF5] bg-white shadow-[0_8px_25px_rgba(11,42,111,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#B8D0FF] hover:shadow-[0_22px_50px_rgba(11,42,111,0.15)]"
                >
                  {/* Image */}
                  <div className="relative h-[225px] shrink-0 overflow-hidden bg-[#EAF1FC]">
                    <Image
                      src={cat.image || data.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D48]/65 via-[#071D48]/5 to-transparent opacity-70 transition-opacity duration-500 group-hover/card:opacity-100" />

                    {/* Number */}
                    <span className="absolute left-4 top-4 flex h-9 min-w-9 items-center justify-center rounded-full border border-white/40 bg-[#09245E]/35 px-2 text-[12px] font-bold tracking-wider text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Icon badge */}
                    <div className="absolute -bottom-1 right-5 flex h-[62px] w-[62px] items-center justify-center rounded-[19px] border-[4px] border-white bg-gradient-to-br from-[#1D6BFF] to-[#0B2A6F] text-white shadow-[0_8px_20px_rgba(11,42,111,0.25)] transition-all duration-500 group-hover/card:-translate-y-3 group-hover/card:rotate-6 group-hover/card:scale-110">
                      <MedicalIcon name={cat.icon} className="h-7 w-7" />
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="relative flex flex-1 flex-col px-5 pb-5 pt-6 sm:px-6 sm:pb-6">
                    <h3 className="pr-2 text-[19px]  lg:min-h-[53px] font-extrabold leading-snug tracking-tight text-[#0B2A6F] transition-colors duration-300 group-hover/card:text-[#1D6BFF] sm:text-[20px]">
                      {cat.title}
                    </h3>

                    <p className="mt-3 flex-1 text-[16px] leading-[1.8] text-slate-900 sm:text-[15px]">
                      {cat.description}
                    </p>

                    {/* Bottom action */}
                    <div className="mt-1 flex items-center justify-between border-t border-[#EAF0F8] pt-4">
                      <span className="font-heading text-[15px] font-bold tracking-wide text-[#0B2A6F] transition-colors duration-300 group-hover/card:text-[#1D6BFF]">
                        {data.exploreLabel}
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4FF] text-[#1D6BFF] transition-all duration-300 group-hover/card:translate-x-1 group-hover/card:bg-[#1D6BFF] group-hover/card:text-white group-hover/card:shadow-[0_5px_15px_rgba(29,107,255,0.3)]">
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5" />
                      </span>
                    </div>

                    {/* Bottom hover accent */}
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 rounded-r-full bg-gradient-to-r from-[#1D6BFF] to-[#60A5FA] transition-all duration-500 group-hover/card:w-full" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {categories.length > 1 && (
            <div
              className="mt-2 flex items-center justify-center gap-2 sm:hidden"
              role="tablist"
              aria-label="Facility slides"
            >
              {categories.map((cat, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to ${cat.title}`}
                    onClick={() => scrollToSlide(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-[#1D6BFF]"
                        : "w-2.5 bg-[#C5D8FF] hover:bg-[#8FB3FF]"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#ffffff] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <ScrollReveal direction="left" className="order-2 lg:order-1">
          <div className="group relative mx-auto w-full max-w-[620px]">
            <div className="relative h-[270px] w-full overflow-hidden rounded-[28px] rounded-br-[80px] rounded-tl-[80px] shadow-[0_25px_60px_rgba(30,80,180,0.2)] sm:h-[340px] lg:h-[360px]">
              <Image
                src={data.image}
                alt={data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mv-float absolute -right-2 top-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 text-[#8DB8FF] shadow-lg backdrop-blur sm:h-20 sm:w-20">
              <Plus strokeWidth={3} className="h-9 w-9 sm:h-11 sm:w-11" />
            </div>
          </div>
        </ScrollReveal>

        <div className="order-1 flex flex-col items-start lg:order-2 lg:items-start">
          <ScrollReveal direction="right">
            <SectionBadge>{data.badge}</SectionBadge>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={70}>
            <SectionTitle className="mt-4 text-[30px] sm:text-[36px] lg:text-[38px]">
              {data.title}
            </SectionTitle>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={140}>
            <p className="mt-3 text-[17px] text-slate-600">
              {data.description}
            </p>
          </ScrollReveal>

          <div className="mt-7 grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#DCE7F8] shadow-[0_10px_30px_rgba(30,80,180,0.08)] ring-1 ring-[#DCE7F8] sm:grid-cols-4">
            {categories.map((cat, index) => (
              <ScrollReveal
                key={cat.id}
                direction="up"
                delay={180 + index * 90}
                distance={20}
                duration={500}
                className="h-full bg-white"
              >
                <Link
                  href={getHref(cat)}
                  className="group/cat flex h-full flex-col items-center justify-center gap-3 bg-white px-3 py-6 text-center transition-colors duration-300 hover:bg-[#EEF4FF]"
                >
                  <span className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#E3EEFF] ring-2 ring-[#DCE9FF] transition-all duration-300 group-hover/cat:scale-110 group-hover/cat:ring-[#1D6BFF]">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        sizes="60px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-[#2F6BFF]">
                        <MedicalIcon name={cat.icon} className="h-6 w-6" />
                      </span>
                    )}
                  </span>
                    <span className="font-heading text-[15px]  min-h-[60px] font-bold leading-snug text-[#0B2A6F]">
                    {cat.title}
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal
            direction="up"
            delay={540}
            className="mt-7 flex w-full justify-start"
          >
            <MedicalButton href={data.button.href} label={data.button.label} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
