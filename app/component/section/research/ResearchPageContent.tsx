import Image from "next/image";
import {
  ArrowRight,
  Atom,
  Crosshair,
  Dna,
  FlaskConical,
  HeartPulse,
  Pill,
  Search,
  ShieldCheck,
  Users,
  CheckCircle2,
} from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

const researchIcons = {
  dna: Dna,
  atom: Atom,
  crosshair: Crosshair,
  pill: Pill,
};

const processIcons = {
  search: Search,
  "flask-conical": FlaskConical,
  users: Users,
  "shield-check": ShieldCheck,
  "heart-pulse": HeartPulse,
};

export default function ResearchPageContent() {
  const content = site.research.pageContent;

  return (
    <div className="relative overflow-hidden bg-white pb-14 pt-7 sm:pb-20">
      <div className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full bg-[#E4EEFF] blur-3xl" />

      {/* Research Focus Section */}
      <section
        aria-labelledby="research-focus-title"
        className="relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8"
      >
        <ScrollReveal direction="up">
          <div className="mb-6">
            <span className="inline-flex rounded-full border border-[#C7DCFF] bg-[#EAF2FF] px-3.5 py-1 text-[12px] font-bold text-[#1D6BFF]">
              {content.focus.badge}
            </span>
            <div className="mt-2.5 flex items-center justify-between gap-5">
              <div>
                <h2
                  id="research-focus-title"
                  className="text-[28px] font-extrabold leading-tight tracking-tight text-[#0B2A6F] sm:text-[34px] lg:text-[36px]"
                >
                  {content.focus.title}
                </h2>
                <p className="mt-1.5 max-w-[650px] text-[15px] leading-relaxed text-[#38527E] sm:text-[16px]">
                  {content.focus.description}
                </p>
              </div>
              <HeartPulse
                aria-hidden="true"
                className="hidden h-14 w-14 shrink-0 text-[#B9D2FF] transition-transform duration-300 hover:scale-110 sm:block"
                strokeWidth={1.6}
              />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.focus.areas.map((area, index) => {
            const Icon = researchIcons[area.icon as keyof typeof researchIcons];
            return (
              <ScrollReveal
                key={area.title}
                direction="up"
                delay={index * 70}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DCE8FA] bg-white shadow-[0_6px_18px_rgba(11,42,111,0.08)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#BFD5F8] hover:shadow-[0_16px_32px_rgba(11,42,111,0.14)]">
                  <div className="relative h-[126px] overflow-hidden bg-[#EAF2FF]">
                    <Image
                      src={area.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A6F]/30 to-transparent" />
                  </div>
                  <div className="relative flex-1 px-4 pb-5 pt-8 text-center">
                    <span className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1767E8] text-white shadow-md transition-transform duration-300 ease-out group-hover:scale-110 group-hover:bg-[#0F56CC]">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h3 className="text-[17px] font-bold leading-snug text-[#0B2A6F]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#516789]">
                      {area.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Research Process Section */}
      <section
        aria-labelledby="research-process-title"
        className="relative mx-auto mt-6 grid max-w-[1300px] gap-6 rounded-[22px] bg-[#EEF5FF] px-5 py-7 sm:px-7 lg:grid-cols-[0.88fr_2fr] lg:items-center lg:px-8"
      >
        <ScrollReveal direction="left">
          <div className="border-b border-[#B9D2FF] pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-7">
            <span className="inline-flex rounded-full border border-[#C7DCFF] bg-[#E1EDFF] px-3.5 py-1 text-[12px] font-bold text-[#1D6BFF]">
              {content.process.badge}
            </span>
            <h2
              id="research-process-title"
              className="mt-2.5 text-[26px] font-extrabold leading-tight tracking-tight text-[#0B2A6F] sm:text-[31px]"
            >
              {content.process.title}
            </h2>
            <p className="mt-2 max-w-[360px] text-[14.5px] leading-relaxed text-[#38527E] sm:text-[15px]">
              {content.process.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3">
          {content.process.steps.map((step, index) => {
            const Icon = processIcons[step.icon as keyof typeof processIcons];
            return (
              <ScrollReveal
                key={step.label}
                direction="up"
                delay={index * 60}
                className="group relative"
              >
                <div className="flex h-full flex-col items-center rounded-2xl px-2 py-2 text-center transition-colors duration-300 hover:bg-white/60">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C4DAFF] bg-white text-[#1767E8] shadow-[0_4px_12px_rgba(29,107,255,0.1)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-[#1767E8] group-hover:bg-[#1767E8] group-hover:text-white group-hover:shadow-[0_10px_20px_rgba(23,103,232,0.25)] sm:h-16 sm:w-16">
                    <Icon
                      aria-hidden="true"
                      className="h-7 w-7 transition-transform duration-300 ease-out group-hover:scale-105 sm:h-8 sm:w-8"
                    />
                  </span>
                  <p className="mt-2.5 max-w-[135px] font-heading text-[13.5px] font-semibold leading-snug text-[#0B2A6F] transition-colors duration-300 group-hover:text-[#1767E8] sm:text-[14px]">
                    {step.label}
                  </p>
                </div>

                {index < content.process.steps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="animate-pulse-x absolute -right-3.5 top-7 hidden h-6 w-6 text-[#4D8DF7] transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:text-[#1767E8] lg:block"
                  />
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Facilities Section */}
      <section
        aria-labelledby="research-facilities-title"
        className="relative mx-auto mt-6 grid max-w-[1300px] overflow-hidden rounded-[22px] border border-[#E0EBFA] bg-[#F4F8FF] md:grid-cols-[0.9fr_1.4fr]"
      >
        <ScrollReveal
          direction="left"
          className="group relative min-h-[230px] overflow-hidden md:min-h-[270px]"
        >
          <Image
            src={content.facilities.image}
            alt={content.facilities.title}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-[#0B2A6F]/10" />
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          className="flex items-center px-5 py-7 sm:px-8 md:px-9"
        >
          <div>
            <span className="inline-flex rounded-full border border-[#C7DCFF] bg-[#EAF2FF] px-3.5 py-1 text-[12px] font-bold text-[#1D6BFF]">
              {content.facilities.badge}
            </span>
            <h2
              id="research-facilities-title"
              className="mt-2.5 text-[26px] font-extrabold leading-tight tracking-tight text-[#0B2A6F] sm:text-[31px]"
            >
              {content.facilities.title}
            </h2>
            <p className="mt-2 max-w-[680px] text-[14.5px] leading-relaxed text-[#38527E] sm:text-[15px]">
              {content.facilities.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
              {content.facilities.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="inline-flex items-center gap-2 text-[16px] font-medium text-[#244270]"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-10 w-10 shrink-0 fill-[#1767E8] text-white"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}