import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "./ScrollReveal";

export default function CtaBanner() {
  const data = site.ctaBanner;
  return (
    <section className="w-full bg-[#ffffff] pb-14 pt-4 sm:pb-16 ">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#0B2A6F] via-[#0C3C9E] to-[#1457D8] px-6 py-10 shadow-[0_25px_60px_rgba(11,42,111,0.35)] sm:px-12 lg:px-14 lg:py-12">
            {/* Heartbeat decoration */}
            {/* Heartbeat decoration */}
            <svg
              viewBox="0 0 540 170"
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 top-1/2 h-[100px] w-[320px] -translate-y-1/2 opacity-40 sm:h-[115px] sm:w-[365px] lg:right-2 lg:h-[125px] lg:w-[400px] lg:opacity-80"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M440 148C440 148 376 110 376 64C376 40 394 24 414 24C428 24 437 32 440 42C443 32 452 24 466 24C486 24 504 40 504 64C504 110 440 148 440 148Z" />
              <path
                className="mv-ecg"
                d="M0 92H168L188 92L204 44L226 136L244 76L258 92H368L388 92L406 62L424 114L440 92H540"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[560px]">
                <h2 className="text-[30px] font-extrabold leading-[1.2] text-white sm:text-[38px]">
                  {data.title}
                </h2>
                <p className="mt-3 text-[16px] text-white/85 sm:text-[18px]">
                  {data.desc}
                </p>
              </div>

              <Link
                href={data.button.href}
                className="group inline-flex h-[56px] items-center gap-2.5 rounded-full bg-[#1D6BFF] px-8 text-[16px] font-semibold text-white shadow-[0_12px_30px_rgba(29,107,255,0.5)] ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#0B2A6F] lg:mr-[280px]"
              >
                {data.button.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
