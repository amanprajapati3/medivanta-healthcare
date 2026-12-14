import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Cpu,
  Globe,
  Headset,
  Plus,
  Stethoscope,
} from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  stethoscope: Stethoscope,
  cpu: Cpu,
  "badge-check": BadgeCheck,
  "clipboard-list": ClipboardList,
  headset: Headset,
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

export default function Choose({ showButton = true }: { showButton?: boolean }) {
  const data = site.whyChooseUs;
  return (
    <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.15fr_0.95fr] lg:gap-8">
          <ScrollReveal direction="left">
            <div className="flex flex-col items-start">
              <SectionBadge>{data.badge}</SectionBadge>
              <SectionTitle className="mt-5">{data.title}</SectionTitle>
              <p className="mt-5 max-w-[440px] text-[17px] leading-[1.75] text-slate-600">
                {data.description}
              </p>
              {showButton && (
                <MedicalButton
                  href={data.button.href}
                  label={data.button.label}
                  className="mt-8"
                />
              )}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
            {data.features.map((feature, index) => (
              <ScrollReveal
                key={feature.id}
                direction="up"
                delay={index * 90}
                distance={24}
                duration={550}
                className="h-full"
              >
                <div className="group flex h-full min-h-[132px] flex-col items-center justify-center rounded-2xl bg-white px-3 py-5 text-center shadow-[0_8px_24px_rgba(30,80,180,0.08)] ring-1 ring-[#E3ECFA] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(29,107,255,0.18)] hover:ring-[#BBD3FF]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C9DAFB] bg-[#F3F8FF] text-[#2F6BFF] transition-all duration-300 group-hover:scale-110 group-hover:border-[#1D6BFF] group-hover:bg-[#1D6BFF] group-hover:text-white">
                    <MedicalIcon name={feature.icon} className="h-6 w-6" />
                  </div>
                  <span className="mt-3 font-heading text-[15px] font-semibold leading-snug text-[#0B2A6F]">
                    {feature.title}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="right">
            <div className="group relative mx-auto w-full max-w-[460px] lg:max-w-none">
              <div className="relative h-[280px] w-full overflow-hidden rounded-[28px] rounded-bl-[80px] rounded-tr-[80px] shadow-[0_25px_60px_rgba(30,80,180,0.2)] sm:h-[340px] lg:h-[360px]">
                <Image
                  src={data.sideImage}
                  alt={data.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <Plus
                aria-hidden="true"
                strokeWidth={3}
                className="mv-float absolute -bottom-4 -right-2 h-14 w-14 text-[#8DB8FF] sm:h-16 sm:w-16"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}