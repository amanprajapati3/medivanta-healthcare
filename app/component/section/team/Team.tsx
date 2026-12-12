"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { MedicalTeamData, site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

const socialIcons = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  linkedin: FaLinkedinIn,
};

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#1D6BFF]">
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#0B2A6F] sm:text-[36px] lg:text-[38px]">
      {children}
    </h2>
  );
}

export default function Team() {
  const data: MedicalTeamData = site.team;
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider || data.members.length === 0) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    const index = Math.round(
      (slider.scrollLeft / maxScroll) * (data.members.length - 1),
    );
    setActiveIndex(Math.min(Math.max(index, 0), data.members.length - 1));
  }, [data.members.length]);

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [handleScroll]);

  const scrollToMember = (index: number) => {
    const slider = sliderRef.current;
    const card = slider?.children[index] as HTMLElement | undefined;
    if (!slider || !card) return;

    const targetLeft =
      card.offsetLeft - (slider.clientWidth - card.offsetWidth) / 2;
    slider.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-8 md:py-12">
      <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#E5EFFF]/70 blur-3xl" />
      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
            <SectionBadge>{data.badge}</SectionBadge>
            <SectionTitle>
              <span className="mt-2 block">{data.title}</span>
            </SectionTitle>
            <p className="mt-2 text-[16px] leading-relaxed text-slate-600 sm:text-[18px]">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-6"
          aria-label="Team members"
        >
          {data.members.map((member, index) => (
            <ScrollReveal
              key={member.slug}
              direction="up"
              delay={index * 80}
              distance={24}
              duration={550}
              className="h-full shrink-0 snap-center sm:w-full"
            >
              <article
                id={member.slug}
                className="group relative flex h-full min-h-[255px] w-[240px] flex-col items-center justify-end overflow-hidden rounded-[22px] border border-[#E6EFFC] bg-[#F4F8FE] px-4 py-5 text-center shadow-[0_8px_24px_rgba(23,103,232,0.1)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#BBD3FF] hover:bg-[#EEF5FF] hover:shadow-[0_14px_28px_rgba(23,103,232,0.14)] sm:w-full sm:py-6"
              >
                {/* Full card link stretched across the card; nested controls sit above it (z-20) */}
                <Link
                  href={`/team/${member.slug}`}
                  aria-label={`View profile for ${member.name}`}
                  className="absolute inset-0 z-10 rounded-[22px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6BFF]"
                />

                {/* Default: covers full card; Hover: shrinks smoothly into arched-bottom portrait frame */}
                <div
                  className="
                    pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden
                    rounded-[22px] bg-gradient-to-b from-[#E7F0FE] to-[#D6E5FD]
                    transition-all duration-500 ease-out
                    group-hover:left-1/2 group-hover:top-5 group-hover:h-[112px] group-hover:w-[114px]
                    group-hover:-translate-x-1/2 group-hover:rounded-t-[28px] group-hover:rounded-b-[44%]
                    sm:group-hover:top-6 sm:group-hover:h-[118px] sm:group-hover:w-[120px]
                  "
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-100"
                  />

                  {/* Faded blue gradient scrim behind text by default; fades out on hover */}
                  <div
                    className="
                      pointer-events-none absolute inset-x-0 bottom-0 h-[62%]
                      bg-gradient-to-t from-[#E8F1FF]/95 via-[#EDF4FF]/80 to-transparent
                      opacity-100 transition-opacity duration-500 ease-out
                      group-hover:opacity-0
                    "
                  />
                </div>

                {/* Text stays pinned at the bottom in the same spot */}
                <div className="pointer-events-none relative z-20 mt-[124px] flex w-full flex-col items-center sm:mt-[130px]">
                  <h3 className="text-[16px] font-bold leading-snug text-[#0B2A6F] transition-colors duration-300 group-hover:text-[#1767E8] sm:text-[17px]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#2F4E7A] transition-colors duration-300 group-hover:text-[#5A7194] sm:text-[13.5px]">
                    {member.specialty}
                  </p>

                  <ul className="pointer-events-auto mt-3.5 flex items-center justify-center gap-2.5">
                    {member.socialLinks.map((social) => {
                      const Icon =
                        socialIcons[
                          social.platform as keyof typeof socialIcons
                        ];
                      return (
                        <li key={social.platform}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on ${social.platform}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1767E8] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B2A6F]"
                          >
                            <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {data.members.length > 1 && (
          <div
            className="mt-3 flex items-center justify-center gap-2 sm:hidden"
            role="tablist"
            aria-label="Team member slides"
          >
            {data.members.map((member, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={member.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${member.name}`}
                  onClick={() => scrollToMember(index)}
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