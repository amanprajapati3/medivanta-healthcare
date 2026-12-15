"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarClock,
  Medal,
  Star,
  Trophy,
} from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { site } from "@/data";
import Breadcrumb from "../../common/Breadcrumb";
import ScrollReveal from "../../common/ScrollReveal";

type Member = (typeof site.team.members)[number];
type TeamContent = (typeof site.team)["detailContent"];

const socialIcons = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  linkedin: FaLinkedinIn,
};

const achievementIcons = [Trophy, Award, Medal, Star];

function SkillBar({
  label,
  value,
  animate,
  delay,
}: {
  label: string;
  value: number;
  animate: boolean;
  delay: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <span className="text-[15px] font-semibold text-[#0B2A6F]">{label}</span>
        <span className="text-sm font-bold text-[#1D6BFF]">{value}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DCE9FF]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1D6BFF] to-[#4F93FF] transition-[width] duration-1000 ease-out"
          style={{
            width: animate ? `${value}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function TeamDetail({
  member,
  others,
}: {
  member: Member;
  others: Member[];
}) {
  const content = site.team.detailContent;
  const skillsRef = useRef<HTMLDivElement>(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setSkillsVisible(true));
      return () => window.cancelAnimationFrame(id);
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Breadcrumb
        title={member.name}
        current={site.team.breadcrumb.current}
        currentHref="/team"
        detail={member.name}
        home="Home"
        bgImage={site.team.breadcrumb.bgImage}
      />
      <main className="bg-[#F3F7FE] py-8 sm:py-12">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start lg:gap-10">
            <ScrollReveal direction="left" distance={35} duration={650}>
              <div className="relative mx-auto w-full max-w-[420px] lg:mx-0">
                <div className="relative overflow-hidden rounded-[28px] border border-[#DCE8FA] bg-[#E8F0FD] shadow-[0_16px_40px_rgba(11,42,111,0.12)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="absolute right-4 top-4 z-10 rounded-2xl bg-[#1D6BFF] px-4 py-3 text-white shadow-[0_10px_24px_rgba(29,107,255,0.35)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    Experience
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold leading-tight">
                    {member.experienceBadge}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100} distance={35} duration={650}>
              <div className="min-w-0">
                <span className="inline-flex rounded-full bg-[#E4EEFF] px-4 py-1.5 text-sm font-bold tracking-wide text-[#1D6BFF]">
                  {member.designation}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0B2A6F] sm:text-4xl lg:text-[44px]">
                  {member.name}
                </h2>
                <p className="mt-1 text-base font-semibold text-[#1D6BFF] sm:text-lg">
                  {member.specialty}
                </p>

                <div className="mt-5 space-y-4">
                  {member.about.map((para, i) => (
                    <p key={i} className="text-base leading-7 text-slate-600 sm:text-[17px]">
                      {para}
                    </p>
                  ))}
                </div>

                <div ref={skillsRef} className="mt-8">
                  <h3 className="text-xl font-extrabold text-[#0B2A6F] sm:text-2xl">
                    {content.skillsTitle}
                  </h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {member.skills.map((skill, index) => (
                      <SkillBar
                        key={skill.label}
                        label={skill.label}
                        value={skill.value}
                        animate={skillsVisible}
                        delay={index * 120}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <ul className="flex items-center gap-3">
                    {member.socialLinks.map((social) => {
                      const Icon = socialIcons[social.platform as keyof typeof socialIcons];
                      if (!Icon) return null;
                      return (
                        <li key={social.platform}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on ${social.platform}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7F0FF] text-[#1D6BFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D6BFF] hover:text-white hover:shadow-[0_8px_18px_rgba(29,107,255,0.25)]"
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <Link
                    href={content.contactHref}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#1D6BFF] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(29,107,255,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A6F]"
                  >
                    {content.contactLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" distance={24} duration={600}>
            <section className="mt-10 rounded-[28px] border border-[#E3EBF8] bg-white p-6 shadow-[0_12px_32px_rgba(11,42,111,0.07)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E7F0FF] text-[#1D6BFF]">
                  <BriefcaseBusiness className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-[#1D6BFF]">
                    {content.aboutLabel}
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#0B2A6F] sm:text-3xl">
                    {content.experienceTitle}
                  </h3>
                </div>
              </div>

              <div className="mt-8 space-y-0">
                {member.experience.map((item) => (
                  <div
                    key={`${item.year}-${item.title}`}
                    className="relative grid gap-3 border-l-2 border-[#D7E6FF] pb-8 pl-7 last:pb-0 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6 sm:pl-8"
                  >
                    <span className="absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#1D6BFF] ring-4 ring-[#EAF2FF]" />
                    <div className="inline-flex items-start gap-2 text-sm font-bold text-[#1D6BFF]">
                      <CalendarClock className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item.year}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#0B2A6F]">{item.title}</h4>
                      <p className="mt-0.5 text-sm font-semibold text-[#4D6FA3]">{item.place}</p>
                      <p className="mt-2 text-base leading-7 text-slate-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={24} duration={600}>
            <section className="mt-8">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#E4EEFF] px-4 py-1.5 text-sm font-bold tracking-wide text-[#1D6BFF]">
                  {content.achievementsTitle}
                </span>
                <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
                  {content.achievementsSubtitle}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {member.achievements.map((item, index) => {
                  const Icon = achievementIcons[index % achievementIcons.length];
                  return (
                    <div
                      key={`${item.year}-${item.title}`}
                      className="group relative overflow-hidden rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_8px_24px_rgba(11,42,111,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#BBD3FF] hover:shadow-[0_16px_34px_rgba(29,107,255,0.14)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#1D6BFF] transition-colors duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white">
                          <Icon className="h-7 w-7" />
                        </span>
                        <span className="rounded-full bg-[#F0F6FF] px-3 py-1 text-xs font-bold text-[#0B2A6F]">
                          {item.year}
                        </span>
                      </div>
                      <h4 className="mt-5 text-lg font-extrabold leading-snug text-[#0B2A6F]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
                      <div className="mt-4 h-1 w-12 rounded-full bg-[#D7E7FF] transition-all duration-300 group-hover:w-20 group-hover:bg-[#1D6BFF]" />
                    </div>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>

          {others.length > 0 && (
            <section className="mt-12">
              <ScrollReveal direction="up" distance={20} duration={550}>
                <div className="mx-auto max-w-2xl text-center">
                  <span className="inline-flex rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#1D6BFF]">
                    {site.team.badge}
                  </span>
                  <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B2A6F] sm:text-[36px]">
                    {content.otherMembersTitle}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-slate-600 sm:text-lg">
                    {content.otherMembersSubtitle}
                  </p>
                </div>
              </ScrollReveal>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((m, index) => (
                  <ScrollReveal
                    key={m.slug}
                    direction="up"
                    delay={index * 80}
                    distance={24}
                    duration={550}
                    className="h-full"
                  >
                    <Link
                      href={`/team/${m.slug}`}
                      className="group flex h-full items-center gap-4 rounded-2xl border border-[#E6EFFC] bg-white p-4 shadow-[0_8px_24px_rgba(23,103,232,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#BBD3FF] hover:shadow-[0_16px_32px_rgba(29,107,255,0.14)]"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#E7F0FE]">
                        <Image
                          src={m.image}
                          alt={m.name}
                          fill
                          sizes="80px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#1D6BFF]">
                          {m.designation || m.specialty}
                        </p>
                        <h4 className="mt-1 truncate text-lg font-bold text-[#0B2A6F] transition-colors group-hover:text-[#1D6BFF]">
                          {m.name}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">{m.specialty}</p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F6FF] text-[#1D6BFF] transition-all duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
