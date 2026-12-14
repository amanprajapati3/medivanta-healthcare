"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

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

type BlogPost = {
  id: number;
  slug: string;
  image: string;
  date: string;
  title: string;
  readMoreText: string;
  excerpt?: string;
};

export default function Blog({
  layout = "home",
}: { layout?: "home" | "page" } = {}) {
  const data = site.blog;
  const allPosts = data.posts as BlogPost[];
  const posts =
    layout === "home"
      ? allPosts.slice(0, data.homeCount ?? allPosts.length)
      : allPosts;
  const featuredPost = posts[0];
  const secondaryPosts = posts.slice(1, 3);
  const extraPosts = posts.slice(3);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (layout !== "page") return;
    const handleScroll = () => {
      const el = sliderRef.current;
      if (!el || posts.length === 0) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setActiveIndex(0);
        return;
      }
      const ratio = el.scrollLeft / maxScroll;
      const index = Math.round(ratio * (posts.length - 1));
      setActiveIndex(Math.min(Math.max(index, 0), posts.length - 1));
    };
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [layout, posts]);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el || posts.length === 0) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const index = Math.round(ratio * (posts.length - 1));
    setActiveIndex(Math.min(Math.max(index, 0), posts.length - 1));
  };

  const scrollToSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    const targetLeft =
      card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    setActiveIndex(index);
  };

  if (layout === "page") {
    return (
      <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
              <SectionBadge>{data.badge}</SectionBadge>
              <SectionTitle className="mt-4 text-[30px] sm:text-[36px] lg:text-[38px]">
                {data.title}
              </SectionTitle>
              <p className="mt-3 text-[16px] text-slate-600 sm:text-[17px]">
                {data.description}
              </p>
            </div>
          </ScrollReveal>

          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="-mx-4 mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
          >
            {posts.map((post, index) => (
              <ScrollReveal
                key={post.id}
                direction="up"
                delay={index * 90}
                distance={24}
                duration={550}
                className="h-full shrink-0 basis-[86%] snap-center sm:basis-auto"
              >
                <Link href={`/${post.slug}`} className="block h-full">
                  <article className="group relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-[#061846] shadow-[0_12px_32px_rgba(11,42,111,0.16)] ring-1 ring-[#1D6BFF]/25 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(29,107,255,0.28)]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061846]/95 via-[#0B2A6F]/65 to-[#061846]/20 transition-opacity duration-300 group-hover:from-[#061846]/98 group-hover:via-[#0D358A]/80" />

                    <span className="absolute right-3.5 top-3.5 z-10 rounded-full bg-[#1D6BFF] px-3.5 py-1 text-[13px] font-semibold text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                      {post.date}
                    </span>

                    <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 sm:p-6">
                      <h3 className="text-[19px] font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#9EC5FF] sm:text-[20px]">
                        {post.title}
                      </h3>

                      <div className="grid grid-rows-[1fr] opacity-100 transition-all duration-300 ease-out sm:grid-rows-[0fr] sm:opacity-0 sm:group-hover:mt-2 sm:group-hover:grid-rows-[1fr] sm:group-hover:opacity-100">
                        <p className="mt-2 overflow-hidden line-clamp-2 text-[14px] leading-relaxed text-white/85 sm:mt-0">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-1.5 text-[14px] font-semibold text-white transition-all duration-300 group-hover:gap-2.5 group-hover:text-[#9EC5FF]">
                        <span>{post.readMoreText}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {posts.length > 1 && (
            <div
              className="mt-2 flex items-center justify-center gap-2 sm:hidden"
              role="tablist"
              aria-label="Blog slides"
            >
              {posts.map((post, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={post.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to ${post.title}`}
                    onClick={() => scrollToSlide(index)}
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

  return (
    <section className="relative w-full overflow-hidden bg-[#ffffff] py-8 md:py-12">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col items-start">
              <SectionBadge>{data.badge}</SectionBadge>
              <SectionTitle className="mt-4 text-[30px] sm:text-[36px] lg:text-[38px]">
                {data.title}
              </SectionTitle>
              <p className="mt-3 text-[16px] text-slate-600 sm:text-[17px]">
                {data.description}
              </p>
            </div>

            <Link
              href={data.viewAll.href}
              className="group inline-flex items-center gap-2 text-[16px] font-semibold text-[#1D6BFF] transition-colors hover:text-[#0B2A6F]"
            >
              {data.viewAll.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </ScrollReveal>

        {featuredPost && (
          <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            <ScrollReveal
              direction="up"
              delay={0}
              distance={24}
              duration={550}
              className="lg:col-span-6 lg:h-[444px]"
            >
              <Link
                href={`/${featuredPost.slug}`}
                className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0B2A6F] shadow-[0_10px_30px_rgba(30,80,180,0.08)] ring-1 ring-[#E3ECFA] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(29,107,255,0.2)] sm:min-h-[390px]"
              >
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06153A]/95 via-[#06153A]/45 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-[#1D6BFF] px-3.5 py-1 text-[13px] font-semibold text-white shadow-md">
                  {featuredPost.date}
                </span>
                <div className="relative z-10 flex flex-col p-6 sm:p-7">
                  <h3 className="text-[22px] font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#B9CFFF] sm:text-[26px]">
                    {featuredPost.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                    {featuredPost.readMoreText}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>

            {secondaryPosts.length > 0 && (
              <div className="flex flex-col gap-5 sm:grid sm:grid-cols-2 lg:col-span-6 lg:flex lg:h-[444px] lg:grid-cols-1 lg:gap-5">
                {secondaryPosts.map((post, index) => (
                  <ScrollReveal
                    key={post.id}
                    direction="up"
                    delay={(index + 1) * 90}
                    distance={24}
                    duration={550}
                    className="h-full lg:h-[212px]"
                  >
                    <Link
                      href={`/${post.slug}`}
                      className="group relative flex h-full min-h-[210px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0B2A6F] shadow-[0_10px_30px_rgba(30,80,180,0.08)] ring-1 ring-[#E3ECFA] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(29,107,255,0.18)] lg:min-h-0"
                    >
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 620px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06153A]/95 via-[#06153A]/50 to-transparent" />
                      <span className="absolute right-3.5 top-3.5 rounded-full bg-[#1D6BFF] px-3 py-1 text-[12px] font-semibold text-white shadow-md">
                        {post.date}
                      </span>
                      <div className="relative z-10 flex flex-col p-5">
                        <h3 className="line-clamp-2 text-[18px] font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#B9CFFF] sm:text-[19px]">
                          {post.title}
                        </h3>
                        <span className="mt-2.5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-white">
                          {post.readMoreText}
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        )}

        {extraPosts.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {extraPosts.map((post, index) => (
              <ScrollReveal
                key={post.id}
                direction="up"
                delay={index * 90}
                distance={24}
                duration={550}
                className="h-full"
              >
                <Link
                  href={`/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(30,80,180,0.08)] ring-1 ring-[#E3ECFA] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(29,107,255,0.2)]"
                >
                  <div className="relative h-[210px] w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-[#1D6BFF] px-3.5 py-1 text-[13px] font-semibold text-white shadow-md">
                      {post.date}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[19px] font-bold leading-snug text-[#0B2A6F] transition-colors duration-300 group-hover:text-[#1D6BFF] lg:min-h-[60px]">
                      {post.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#1D6BFF]">
                      {post.readMoreText}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
