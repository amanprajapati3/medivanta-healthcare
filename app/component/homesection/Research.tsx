import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

function MedicalButton({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#1D6BFF] px-7 text-[16px] font-semibold text-white shadow-[0_10px_30px_rgba(29,107,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0F58E6] ${className}`}
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export default function Research({ showButton = true }: { showButton?: boolean }) {
  const data = site.research;
  const subDescription =
    "subDescription" in data && typeof data.subDescription === "string"
      ? data.subDescription
      : "";
  const highlights =
    "highlights" in data && Array.isArray(data.highlights)
      ? data.highlights
      : [];

  return (
    <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#DCE9FF]/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8">
        <div className="flex flex-col items-start">
          <ScrollReveal direction="left">
            <SectionBadge>{data.badge}</SectionBadge>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={70}>
            <SectionTitle className="mt-4 max-w-[540px] text-[32px] sm:text-[38px] lg:text-[42px]">
              {data.title}
            </SectionTitle>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={140}>
            <p className="mt-4 max-w-[520px] text-[16.5px] leading-[1.7] text-slate-600 sm:text-[17px]">
              {data.description}
            </p>
          </ScrollReveal>

          {subDescription && (
            <ScrollReveal direction="left" delay={180}>
              <p className="mt-3 max-w-[520px] text-[16.5px] leading-[1.65] text-slate-600 sm:text-[17px]">
                {subDescription}
              </p>
            </ScrollReveal>
          )}

          {highlights.length > 0 && (
            <div className="mt-6 grid w-full max-w-[540px] grid-cols-3 gap-2.5 sm:gap-3.5">
              {highlights.map((item, idx) => (
                <ScrollReveal
                  key={`${item.label}-${idx}`}
                  direction="up"
                  delay={210 + idx * 90}
                  distance={24}
                  duration={550}
                  className="h-full"
                >
                  <div className="group/stat relative h-full overflow-hidden rounded-2xl border border-[#DCE9FF] bg-[#F7FAFF] px-3 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#9EC0FF] hover:bg-white hover:shadow-[0_14px_30px_rgba(29,107,255,0.14)] sm:px-4 sm:py-4">
                    {/* Top-right subtle glow */}
                    <span className="pointer-events-none absolute -right-4 -top-4 h-12 w-12 rounded-full bg-[#1D6BFF]/10 opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100" />

                    <p className="text-[19px] font-extrabold leading-tight text-[#1D6BFF] transition-transform duration-300 group-hover/stat:translate-x-0.5 group-hover/stat:text-[#0B2A6F] sm:text-[22px]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[12px] font-medium leading-snug text-slate-600 transition-colors duration-300 group-hover/stat:text-slate-800 sm:text-[13px]">
                      {item.label}
                    </p>

                    {/* Animated bottom accent bar */}
                    <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1D6BFF] to-[#60A5FA] transition-transform duration-300 group-hover/stat:scale-x-100" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}

          {showButton && (
            <ScrollReveal direction="left" delay={480}>
              <MedicalButton
                href={data.button.href}
                label={data.button.label}
                className="mt-7"
              />
            </ScrollReveal>
          )}
        </div>

        <ScrollReveal direction="right">
          <div className="group relative mx-auto h-[270px] w-full max-w-[680px] sm:h-[340px] lg:h-[400px]">
            <div className="absolute inset-0 -skew-x-[8deg] overflow-hidden rounded-[40px] shadow-[0_25px_60px_rgba(30,80,180,0.25)]">
              <div className="absolute inset-y-0 -inset-x-12 skew-x-[8deg]">
                <Image
                  src={data.image}
                  alt={data.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}