"use client";

import { ChevronRight, FileText } from "lucide-react";
import { MedicalLegalData, SectionProps, site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

export default function Legal({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<MedicalLegalData>) {
  const content = data ?? site.privacy;

  return (
    <section
      id="legal"
      className={`relative w-full overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#EBF2FF]/70 to-[#F4F8FF] py-12 sm:py-16 lg:py-20 ${className}`}
    >
      {/* Subtle ambient healthcare glow */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#1D6BFF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#60A5FA]/15 blur-3xl" />

      <div
        className={`relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        {/* Section Heading */}
        <ScrollReveal direction="up">
          <div className="max-w-[820px]">
            <span className="inline-flex rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#1D6BFF]">
              {content.badge}
            </span>
            <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B2A6F] sm:text-[36px]">
              {content.title}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {content.description}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E8F1FF] px-4 py-1.5 text-[12.5px] font-semibold text-[#1D6BFF] ring-1 ring-[#D2E3FF] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D6BFF] hover:text-white hover:shadow-[0_8px_18px_rgba(29,107,255,0.24)]">
              <FileText className="h-4 w-4" />
              {content.lastUpdated}
            </div>
          </div>
        </ScrollReveal>

        {/* Policy Sections */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
          {content.sections.map((section, index) => (
            <ScrollReveal
              key={section.id}
              direction="up"
              delay={index * 60}
              distance={20}
              duration={500}
              className="h-full"
            >
              <article className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-[#E2ECFC] bg-white p-5 shadow-[0_8px_24px_rgba(11,42,111,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9EC0FF] hover:shadow-[0_18px_40px_rgba(29,107,255,0.15)] sm:p-6">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#1D6BFF] via-[#4F8CFF] to-[#0B2A6F] transition-transform duration-300 group-hover:scale-x-100" />

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FF] text-[15px] font-extrabold text-[#1D6BFF] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#1D6BFF] group-hover:text-white group-hover:shadow-[0_8px_18px_rgba(29,107,255,0.3)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[16.5px] font-extrabold tracking-tight text-[#0B2A6F] transition-colors duration-300 group-hover:text-[#1D6BFF] sm:text-[17.5px]">
                    {section.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-500 sm:text-[14px]">
                    {section.description}
                  </p>
                </div>

              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
