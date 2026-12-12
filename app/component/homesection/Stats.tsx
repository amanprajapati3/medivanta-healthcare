"use client";

import React, { useEffect, useRef, useState } from "react";
import { Globe, HeartHandshake, ShieldCheck, UserRound } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../common/ScrollReveal";

const icons: Record<string, React.ReactNode> = {
  "shield-check": <ShieldCheck className="h-6 w-6 sm:h-7 sm:w-7" />,
  "user-round": <UserRound className="h-6 w-6 sm:h-7 sm:w-7" />,
  "heart-handshake": <HeartHandshake className="h-6 w-6 sm:h-7 sm:w-7" />,
  globe: <Globe className="h-6 w-6 sm:h-7 sm:w-7" />,
};

function parseStatTarget(target: number | string) {
  if (typeof target === "number") {
    const str = String(target);
    return {
      numericTarget: Number.isFinite(target) ? target : 0,
      decimals: str.includes(".") ? str.split(".")[1].length : 0,
      hasCommas: false,
    };
  }

  const cleaned = target.trim();
  const hasCommas = cleaned.includes(",");
  const match = cleaned.match(/^[\d,]+(?:\.\d+)?/);
  const rawNumber = match ? match[0].replace(/,/g, "") : "0";
  const parsed = parseFloat(rawNumber);
  const decimals = rawNumber.includes(".") ? rawNumber.split(".")[1].length : 0;

  return {
    numericTarget: Number.isNaN(parsed) ? 0 : parsed,
    decimals,
    hasCommas,
  };
}

function AnimatedCounter({
  target,
  duration = 1600,
  start,
}: {
  target: number | string;
  duration?: number;
  start: boolean;
}) {
  const { numericTarget, decimals, hasCommas } = parseStatTarget(target);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrameId: number;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease-out cubic curve for a smooth deceleration at the end
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(easedProgress * numericTarget);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(numericTarget);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [start, numericTarget, duration]);

  const formatted = count.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: hasCommas,
  });

  return <>{formatted}</>;
}

export default function Stats() {
  const data = site.stats;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Triggers once when section enters viewport
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 -mt-10 mb-10 w-full bg-transparent sm:-mt-16"
    >
      <div className="mx-auto px-4 lg:max-w-[1000px] lg:px-8 xl:max-w-[1200px]">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-0">
          {data.map((stat, idx) => (
            <ScrollReveal
              key={stat.id}
              direction="up"
              delay={idx * 90}
              distance={24}
              duration={550}
              className="h-full"
            >
              <div
                className={`flex h-full flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:text-left ${
                  idx !== 0 ? "lg:border-l lg:border-[#D5E2F7]" : ""
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#DCE9FF] text-[#2F6BFF] sm:h-16 sm:w-16">
                  {icons[stat.icon]}
                </div>
                <div className="flex flex-col">
                  <span className="text-[28px] font-extrabold leading-none text-[#0B2A6F] tabular-nums sm:text-[32px]">
                    <AnimatedCounter target={stat.number} start={isVisible} />
                    {stat.suffix}
                  </span>
                  <span className="mt-1.5 text-[14px] font-medium text-slate-500 sm:text-[15px]">
                    {stat.label}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}