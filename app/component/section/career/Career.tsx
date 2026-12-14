"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MedicalCareerData, SectionProps, site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";
export default function Career({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<MedicalCareerData>) {
  const content = data ?? site.career;
  const [activeFilter, setActiveFilter] = useState<string>(
    content.filters[0] ?? "All"
  );

  const filteredJobs = useMemo(() => {
    if (!activeFilter || activeFilter.toLowerCase() === "all") {
      return content.jobs;
    }
    return content.jobs.filter(
      (job) => job.category.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [activeFilter, content.jobs]);

  return (
    <section
      id="career"
      className={`relative w-full overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#EBF2FF]/80 to-[#F4F8FF] py-8 md:py-12 ${className}`}
    >
      {/* Subtle ambient healthcare glow */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#1D6BFF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#60A5FA]/15 blur-3xl" />

      <div
        className={`relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        {/* Header & Filter Bar */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <ScrollReveal direction="up" delay={0} distance={18} duration={480}>
              <span className="inline-flex items-center rounded-full bg-[#DCEAFF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1D6BFF] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D6BFF] hover:text-white hover:shadow-[0_6px_16px_rgba(29,107,255,0.25)]">
                {content.badge}
              </span>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={70} distance={18} duration={480}>
              <h2 className="mt-3 text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#0B2A6F] sm:text-[36px] lg:text-[40px]">
                {content.title}
              </h2>
            </ScrollReveal>
          </div>

          {/* Working Filter Buttons (scrollable on tiny screens, wrapped cleanly on tablet/desktop) */}
          <ScrollReveal
            direction="up"
            delay={120}
            distance={18}
            duration={480}
            className="w-full lg:w-auto"
          >
            <div
              role="tablist"
              aria-label="Filter open positions by department"
              className="-mx-4 flex flex-wrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            >
              {content.filters.map((filter) => {
                const isActive =
                  activeFilter.toLowerCase() === filter.toLowerCase();

                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-[13px] font-bold transition-all duration-200 sm:px-5 sm:text-[13.5px] ${
                      isActive
                        ? "bg-[#1D6BFF] text-white shadow-[0_8px_20px_rgba(29,107,255,0.3)] -translate-y-0.5"
                        : "border border-[#D5E4FC] bg-white/90 text-[#1D6BFF] hover:-translate-y-0.5 hover:border-[#1D6BFF] hover:bg-[#EBF3FF] hover:shadow-[0_6px_16px_rgba(29,107,255,0.14)]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Jobs Grid */}
        {filteredJobs.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredJobs.map((job, index) => (
              <ScrollReveal
                key={job.id}
                direction="up"
                delay={index * 70}
                distance={22}
                duration={500}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2ECFC] bg-white p-6 shadow-[0_10px_28px_rgba(11,42,111,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9EC0FF] hover:shadow-[0_20px_44px_rgba(29,107,255,0.16)] sm:p-7">
                  {/* Top animated accent bar */}
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#1D6BFF] via-[#4F8CFF] to-[#0B2A6F] transition-transform duration-300 group-hover:scale-x-100" />

                  <div>
                    {/* Department Pill */}
                    <span className="inline-flex items-center rounded-full bg-[#E8F1FF] px-3 py-1 text-[11.5px] font-bold text-[#1D6BFF] transition-colors duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white">
                      {job.category}
                    </span>

                    {/* Role Title */}
                    <h3 className="mt-3.5 text-[19px] font-extrabold leading-snug tracking-tight text-[#0B2A6F] transition-colors duration-300 group-hover:text-[#1D6BFF] sm:text-[20px]">
                      {job.title}
                    </h3>

                    {/* Meta Line: Location · Type · Experience */}
                    <p className="mt-2 text-[13px] font-medium text-slate-500 sm:text-[13.5px]">
                      {job.location} · {job.type} · {job.experience}
                    </p>
                  </div>

                  {/* View Job Button */}
                  <div className="mt-6">
                    <Link
                      href={`/${job.slug.replace(/^\/+/, "")}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#BFD6FD] bg-white px-4 py-2 text-[13px] font-bold text-[#1D6BFF] transition-all duration-300 group-hover:border-[#1D6BFF] group-hover:bg-[#1D6BFF] group-hover:text-white group-hover:shadow-[0_8px_18px_rgba(29,107,255,0.28)]"
                    >
                      <span>{job.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#DCE8FC] bg-white px-6 py-12 text-center shadow-[0_8px_24px_rgba(11,42,111,0.05)]">
            <p className="text-[16px] font-bold text-[#0B2A6F]">
              {content.emptyState.messagePrefix} {activeFilter}{" "}
              {content.emptyState.messageSuffix}
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1D6BFF] px-5 py-2.5 text-[13.5px] font-bold text-white transition-all duration-200 hover:bg-[#0B2A6F]"
            >
              {content.emptyState.resetLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}