"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { MedicalThankYouData, SectionProps, site } from "@/data";

export interface ThankYouProps extends SectionProps<MedicalThankYouData> {
  referenceId?: string;
}

export default function ThankYou({
  data,
  className = "",
  contentClassName = "",
}: ThankYouProps) {
  const content = data ?? site.thankYou;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="thank-you"
      aria-labelledby="thank-you-heading"
      className={`relative flex min-h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F2F6FF] via-[#E8F0FF] to-[#EEF4FF] px-4 py-20 sm:px-6 lg:py-20 ${className}`}
    >
      {/* Decorative soft blue circles matching the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-1/3 h-20 w-20 rounded-full bg-[#BFD4FC]/55 transition-transform duration-1000 ease-out"
        style={{
          transform: mounted ? "translateY(0px)" : "translateY(16px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] bottom-[16%] h-7 w-7 rounded-full bg-[#BFD4FC]/55 transition-transform duration-1000 delay-150 ease-out"
        style={{
          transform: mounted
            ? "translateY(0px) scale(1)"
            : "translateY(12px) scale(0.9)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[10%] h-12 w-12 rounded-full bg-[#BFD4FC]/55 transition-transform duration-1000 delay-100 ease-out"
        style={{
          transform: mounted ? "translateY(0px)" : "translateY(-14px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-[8%] h-36 w-36 rounded-full bg-[#BFD4FC]/55 transition-transform duration-1000 delay-200 ease-out"
        style={{
          transform: mounted
            ? "translateY(0px) scale(1)"
            : "translateY(20px) scale(0.92)",
        }}
      />

      {/* Centered Confirmation Card */}
      <div
        className={`relative z-10 w-full max-w-[540px] rounded-3xl border border-white/90 bg-white px-6 py-10 text-center shadow-[0_22px_55px_rgba(11,42,111,0.08)] transition-all duration-700 ease-out hover:border-[#C7DCFF] hover:shadow-[0_28px_68px_rgba(29,107,255,0.14)] sm:px-11 sm:py-12 ${
          mounted
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-[0.98] opacity-0"
        } ${contentClassName}`}
      >
        {/* Checkmark Ring Badge */}
        <div
          className={`group/badge relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#1D6BFF] bg-[#EAF2FF] transition-all duration-700 delay-100 ease-out hover:scale-110 hover:bg-[#1D6BFF] sm:h-[72px] sm:w-[72px] ${
            mounted ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          <span className="pointer-events-none absolute -inset-2 rounded-full bg-[#1D6BFF]/10 opacity-0 transition-opacity duration-300 group-hover/badge:opacity-100" />
          <Check
            strokeWidth={2.75}
            className="h-8 w-8 text-[#1D6BFF] transition-transform duration-300 group-hover/badge:scale-110 group-hover/badge:text-white sm:h-9 sm:w-9"
          />
        </div>

        {/* Heading */}
        <h1
          id="thank-you-heading"
          className={`mt-6 text-[28px] font-extrabold tracking-tight text-[#0B2A6F] transition-all duration-600 delay-150 ease-out sm:text-[34px] ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {content.title}
        </h1>

        {/* Supporting Message */}
        <p
          className={`mx-auto mt-3 max-w-[400px] text-[14.5px] leading-[1.6] text-slate-500 transition-all duration-600 delay-200 ease-out sm:text-[15.5px] ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {content.description}
        </p>

        {/* Action Buttons */}
        <div
          className={`mt-7 flex flex-col items-center justify-center gap-3 transition-all duration-600 delay-300 ease-out sm:flex-row sm:gap-3.5 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <Link
            href={content.primaryButton.href}
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-[#1D6BFF] px-5 text-[12.5px] font-bold text-white shadow-[0_8px_20px_rgba(29,107,255,0.28)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#0B2A6F] hover:shadow-[0_12px_26px_rgba(11,42,111,0.32)] active:translate-y-0 sm:w-auto"
          >
            {content.primaryButton.label}
          </Link>

          <Link
            href={content.secondaryButton.href}
            className="inline-flex h-10 w-full items-center justify-center rounded-full border border-[#C6DAFC] bg-white px-5 text-[12.5px] font-bold text-[#1D6BFF] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#1D6BFF] hover:bg-[#EEF4FF] hover:shadow-[0_8px_18px_rgba(29,107,255,0.14)] active:translate-y-0 sm:w-auto"
          >
            {content.secondaryButton.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
