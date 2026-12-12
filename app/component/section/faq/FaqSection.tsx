"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, Plus } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

export default function FaqSection() {
  const data = site.faq;
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <section className="relative overflow-x-clip bg-white py-8 md:py-12">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#E4EEFF]/70 blur-3xl" />
      <div className="relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="mb-5 sm:mb-6">
            <span className="inline-flex rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#1D6BFF]">
              {data.badge}
            </span>
            <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B2A6F] sm:text-[36px]">
              {data.title}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Top-aligned grid with stretchable right-hand image */}
        <div className="grid items-stretch gap-7 md:grid-cols-[1.35fr_0.85fr] lg:gap-10">
          <div className="min-w-0 space-y-2.5">
            {data.questions.map((item, index) => {
              const isOpen = openQuestion === index;
              const answerId = `faq-answer-${index}`;
              return (
                <ScrollReveal
                  key={item.question}
                  direction="up"
                  delay={index * 55}
                  className="min-w-0"
                >
                  <article
                    className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                      isOpen
                        ? "border-[#1767E8] bg-[#EEF5FF] shadow-[0_10px_24px_rgba(23,103,232,0.14)]"
                        : "border-[#E0EAF8] bg-white hover:-translate-y-0.5 hover:border-[#A8C8FC] hover:bg-[#F7FAFF] hover:shadow-[0_8px_20px_rgba(11,42,111,0.08)]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : index)
                      }
                      className={`flex min-h-[54px] w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors duration-300 sm:px-5 ${
                        isOpen
                          ? "bg-[#1767E8] text-white"
                          : "bg-transparent text-[#153365] hover:bg-[#EEF4FF]"
                      }`}
                    >
                      <ChevronRight
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-out ${
                          isOpen
                            ? "rotate-90 text-white"
                            : "text-[#1767E8]"
                        }`}
                      />
                      <span
                        className={`flex-1 text-[14px] font-bold transition-colors duration-300 sm:text-[15px] ${
                          isOpen ? "text-white" : "text-[#153365]"
                        }`}
                      >
                        {item.question}
                      </span>
                      <Plus
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-out ${
                          isOpen
                            ? "rotate-45 text-white"
                            : "rotate-0 text-[#1767E8]"
                        }`}
                      />
                    </button>

                    {/* Smooth accordion open/close transition */}
                    <div
                      id={answerId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`border-t px-4 pb-4 pl-11 pt-3 transition-opacity duration-300 sm:px-5 sm:pl-12 ${
                            isOpen
                              ? "border-[#C7DCFF] bg-[#E8F1FF]/85 opacity-100"
                              : "border-transparent bg-[#F4F8FF] opacity-0"
                          }`}
                        >
                          <p className="text-[13px] leading-relaxed text-[#244270] sm:text-[14px]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Stretches with left FAQ column while staying aligned at the top */}
          <ScrollReveal
            direction="up"
            className="flex h-full min-h-[260px] w-full min-w-0"
          >
            <div className="group relative h-full min-h-[260px] w-full overflow-hidden rounded-[24px] bg-[#EAF2FF] shadow-[0_18px_40px_rgba(11,42,111,0.13)]">
              <Image
                src={data.image}
                alt="Healthcare products and pharmacy services"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A6F]/30 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}