"use client";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { MedicalMissionVisionData, SectionProps, site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

export default function MissionVision({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<MedicalMissionVisionData>) {
  const content = data ?? site.missionVision;

  return (
    <section
      id="mission-vision"
      className={`relative w-full overflow-hidden bg-white py-8 md:py-12 ${className}`}
    >
      <div className={`mx-auto max-w-[1300px] space-y-12 px-4 sm:space-y-10 sm:px-6  lg:px-8 ${contentClassName}`}>

        {/* Mission */}
        <div className="grid grid-cols-1  gap-9 md:grid-cols-2 md:gap-10 lg:gap-16">
          <ScrollReveal direction="left" distance={35} duration={650}>
            <div className="max-w-[480px]">
              <span className="text-[12px] font-bold uppercase tracking-[2px] text-[#1D6BFF]">
                {content.mission.eyebrow}
              </span>

              <h2 className="mt-1 text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#102344] sm:text-[40px] lg:text-[46px]">
                {content.mission.title}
              </h2>

              <span className="mt-1 block h-[3px] w-14 rounded-full bg-[#4579e9]" />

              <p className="mt-2 text-[14px] leading-[1.9] text-slate-500 sm:text-[15px]">
                {content.mission.description}
              </p>

              <ul className="mt-2 space-y-0">
                {content.mission.points.map((point) => (
                  <li
                    key={point}
                    className="group flex items-start gap-3 rounded-xl px-1 py-1 transition-all duration-300 hover:translate-x-1 hover:bg-[#EEF4FF]"
                  >
                    <span className=" flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6EFFF] text-[#1D6BFF] transition-all duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white group-hover:shadow-[0_6px_14px_rgba(29,107,255,0.28)]">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <span className="text-[14px] mt-1 leading-[1.75] font-semibold text-slate-600 transition-colors duration-300 group-hover:text-[#102344] sm:text-[15px]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" distance={35} duration={650} delay={100}>
            <div className="group relative mx-auto w-full max-w-[530px]">
              <div className="absolute -right-4 -top-4 h-28 w-28 rounded-tr-[35px] border-r-[3px] border-t-[3px] border-[#1D6BFF] sm:-right-5 sm:-top-5" />

              <div className="relative aspect-[1.4/1] overflow-hidden rounded-[12px] bg-[#EEF3F9] shadow-[0_15px_35px_rgba(16,35,68,0.13)]">
                <Image
                  src={content.mission.image}
                  alt={content.mission.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-bl-[30px] border-b-[3px] border-l-[3px] border-[#1D6BFF] sm:-bottom-5 sm:-left-5" />
            </div>
          </ScrollReveal>
        </div>

        {/* Vision */}
        <div className="grid grid-cols-1 items-center gap-9 md:grid-cols-2 md:gap-10 lg:gap-16">
          <ScrollReveal direction="left" distance={35} duration={650} className="order-2 md:order-1">
            <div className="relative mx-auto grid w-full max-w-[530px] grid-cols-2 grid-rows-2 gap-3 sm:gap-4">

              {/* First image */}
              <div className="relative row-span-2 min-h-[280px] overflow-hidden rounded-[18px] rounded-br-[45px] bg-[#EEF3F9] shadow-[0_12px_30px_rgba(16,35,68,0.10)] sm:min-h-[350px]">
                <Image
                  src={content.vision.images[0].src}
                  alt={content.vision.images[0].alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Second image */}
              <div className="relative min-h-[135px] overflow-hidden rounded-[18px] rounded-tr-[40px] bg-[#EEF3F9] shadow-[0_12px_30px_rgba(16,35,68,0.10)] sm:min-h-[165px]">
                <Image
                  src={content.vision.images[1].src}
                  alt={content.vision.images[1].alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Third image */}
              <div className="relative min-h-[135px] overflow-hidden rounded-[18px] rounded-br-[40px] bg-[#EEF3F9] shadow-[0_12px_30px_rgba(16,35,68,0.10)] sm:min-h-[165px]">
                <Image
                  src={content.vision.images[2].src}
                  alt={content.vision.images[2].alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="pointer-events-none absolute -left-5 top-8 -z-10 h-28 w-28 rounded-full border-[2px] border-dashed border-[#F2A34C]/30" />
              <div className="pointer-events-none absolute -bottom-4 right-5 -z-10 h-20 w-20 rounded-full bg-[#FFF2E2]" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" distance={35} duration={650} delay={100} className="order-1 md:order-2">
            <div className="max-w-[480px]">
              <span className="text-[12px] font-bold uppercase tracking-[2px] text-[#1D6BFF]">
                {content.vision.eyebrow}
              </span>

              <h2 className="mt-1 text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#102344] sm:text-[40px] lg:text-[46px]">
                {content.vision.title}
              </h2>

              <span className="mt-1 block h-[3px] w-14 rounded-full bg-[#1D6BFF]" />

              <p className="mt-2 text-[14px] leading-[1.9] text-slate-500 sm:text-[15px]">
                {content.vision.description}
              </p>

              <ul className="mt-2 space-y-0">
                {content.vision.points.map((point) => (
                  <li
                    key={point}
                    className="group flex items-start gap-3 rounded-xl px-1 py-1 transition-all duration-300 hover:translate-x-1 hover:bg-[#EEF4FF]"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6EFFF] text-[#1D6BFF] transition-all duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white group-hover:shadow-[0_6px_14px_rgba(29,107,255,0.28)]">
                      <CheckCircle2 className="h-5 w-6" />
                    </span>
                    <span className="text-[14px] mt-1 leading-[1.75] text-slate-600 font-semibold transition-colors duration-300 group-hover:text-[#102344] sm:text-[16px]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
