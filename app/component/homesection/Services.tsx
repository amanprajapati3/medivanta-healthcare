"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Ambulance,
  ArrowRight,
  FlaskConical,
  HeartPulse,
  Microscope,
  MonitorSmartphone,
  Pill,
  Stethoscope,
} from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "heart-pulse": HeartPulse,
  pill: Pill,
  "flask-conical": FlaskConical,
  microscope: Microscope,
  ambulance: Ambulance,
  stethoscope: Stethoscope,
  "monitor-smartphone": MonitorSmartphone,
};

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

export default function Services({
  limit,
  layout = "home",
}: {
  limit?: number;
  layout?: "home" | "page";
} = {}) {
  const data = site.service;
  const max =
    typeof limit === "number" && limit > 0
      ? limit
      : layout === "home"
        ? (data.homeCount ?? data.services.length)
        : data.services.length;
  const services = data.services.slice(0, max);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el || services.length === 0) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    const ratio = el.scrollLeft / maxScroll;
    const index = Math.round(ratio * (services.length - 1));
    setActiveIndex(Math.min(Math.max(index, 0), services.length - 1));
  }, [services.length]);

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
    el.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-8 md:py-12">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
            <SectionBadge>{data.badge}</SectionBadge>
            <SectionTitle className="mt-4">{data.title}</SectionTitle>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600 sm:text-[18px]">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        <div>
          {/* Mobile: horizontal touch scroll | sm+: grid */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className={layout === "page"
              ? "-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-6 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 sm:pt-0 lg:grid-cols-4"
              : "-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-6 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0 sm:pt-0 md:grid-cols-3 lg:gap-3 xl:grid-cols-5"}
          >
            {services.map((service, index) => (
              <ScrollReveal
                key={service.id}
                direction="up"
                delay={index * 90}
                distance={24}
                duration={550}
                className="shrink-0 snap-center sm:w-full"
              >
                <Link
                  href={`/service${service.slug}`}
                  className="group relative flex h-[250px] w-[240px] flex-col items-center rounded-2xl bg-white px-4 pb-11 pt-7 text-center shadow-[0_10px_30px_rgba(30,80,180,0.08)] ring-1 ring-[#E3ECFA] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(29,107,255,0.2)] hover:ring-[#BBD3FF] sm:w-full sm:max-w-none lg:h-[275px] lg:px-5 lg:pt-8"
                >
                  <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full bg-[#E3EEFF] text-[#2F6BFF] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1D6BFF] group-hover:text-white lg:h-[72px] lg:w-[72px]">
                    <MedicalIcon
                      name={service.icon}
                      className="h-7 w-7 lg:h-8 lg:w-8"
                    />
                  </div>
                  <h3 className="mt-4 line-clamp-1 text-[17px] font-bold leading-snug text-[#0B2A6F] sm:text-[18px] lg:mt-5 lg:text-[19px]">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[15px] leading-snug text-slate-500 lg:text-[15px]">
                    {service.description}
                  </p>
                  <span className="absolute bottom-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border text-[#2F6BFF] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#1D6BFF] group-hover:text-white lg:bottom-4 lg:right-4">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Dynamic Pagination Dots (Mobile Only) */}
          {services.length > 1 && (
            <div
              className="mt-2 flex items-center justify-center gap-2 sm:hidden"
              role="tablist"
              aria-label="Service slides"
            >
              {services.map((service, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to ${service.title}`}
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
      </div>
    </section>
  );
}