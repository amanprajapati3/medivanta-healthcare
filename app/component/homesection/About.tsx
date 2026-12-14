import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  HeartPulse,
  Microscope,
  ShieldCheck,
} from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "shield-check": ShieldCheck,
  microscope: Microscope,
  "heart-pulse": HeartPulse,
  globe: Globe,
};

function MedicalIcon({ name, className }: { name: string; className?: string }) {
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

export default function About({ showButton = true }: { showButton?: boolean }) {
  const data = site.aboutPage;
  const highlights =
    "highlights" in data && Array.isArray(data.highlights)
      ? data.highlights
      : [];

  return (
    <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#DCE9FF]/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="order-1 flex flex-col items-start">
          <ScrollReveal direction="left">
            <SectionBadge>{data.badge}</SectionBadge>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={80}>
            <SectionTitle className="mt-5 max-w-[520px]">
              {data.title}
            </SectionTitle>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={140}>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.75] text-slate-600 sm:text-[18px]">
              {data.desc}
            </p>
          </ScrollReveal>

          {highlights.length > 0 && (
            <ul className="mt-6 grid w-full max-w-[560px] grid-cols-1 gap-3.5 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <ScrollReveal
                  key={`${item.title}-${index}`}
                  direction="up"
                  delay={180 + index * 90}
                  distance={24}
                  duration={550}
                  className="h-full"
                >
                  <li className="group/item flex h-full items-center gap-3.5 rounded-2xl border border-[#E2ECFF] bg-[#F8FBFF] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9EC0FF] hover:bg-white hover:shadow-[0_12px_28px_rgba(29,107,255,0.12)]">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6EFFF] text-[#1D6BFF] transition-all duration-300 group-hover/item:scale-105 group-hover/item:bg-[#1D6BFF] group-hover/item:text-white">
                      <MedicalIcon name={item.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-heading text-[14.5px] font-semibold leading-snug text-[#0B2A6F] transition-colors duration-300 group-hover/item:text-[#1D6BFF] sm:text-[15px]">
                      {item.title}
                    </span>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          )}

          {showButton && (
            <ScrollReveal direction="left" delay={540}>
              <MedicalButton
                href={data.button.href}
                label={data.button.label}
                className="mt-8"
              />
            </ScrollReveal>
          )}
        </div>

        <ScrollReveal direction="right" className="order-2">
          <div className="group relative mx-auto w-full max-w-[640px] pb-6 lg:ml-auto lg:mr-0">
            <div className="relative h-[300px] w-full overflow-hidden rounded-[28px] rounded-bl-[90px] rounded-tr-[90px] shadow-[0_25px_60px_rgba(30,80,180,0.18)] sm:h-[380px] lg:h-[420px]">
              <Image
                src={data.image}
                alt={data.title}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="mv-float absolute bottom-0 right-3 flex items-center gap-3.5 rounded-2xl bg-white px-5 py-4 shadow-[0_18px_40px_rgba(20,60,160,0.2)] sm:right-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D6BFF] text-white">
                <MedicalIcon
                  name={data.floatingBadge.icon}
                  className="h-6 w-6"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-[16px] font-bold leading-tight text-[#0B2A6F]">
                  {data.floatingBadge.title}
                </span>
                <span className="text-[14px] text-slate-500">
                  {data.floatingBadge.desc}
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}