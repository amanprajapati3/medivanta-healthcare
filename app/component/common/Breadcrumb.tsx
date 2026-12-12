import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbProps {
  title: string;
  current: string;
  home: string;
  bgImage?: string;
  detail?: string;
  currentHref?: string;
}

export default function Breadcrumb({
  title,
  current,
  home,
  bgImage,
  detail,
  currentHref,
}: BreadcrumbProps) {
  const isDetailPage = Boolean(detail);
  const currentLink =
    currentHref ||
    `/${current
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}`;

  return (
    <section
      aria-label="Breadcrumb"
      className="relative w-full overflow-hidden bg-[#0B2A6F]"
    >
      {bgImage && (
        <Image
          src={bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      )}

      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#061846]/95 via-[#0B2A6F]/85 via-45% to-transparent to-75% md:block" />
      <div className="absolute inset-0 bg-[#0B2A6F]/65 md:hidden" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061846]/25 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[260px] max-w-[1300px] flex-col justify-center px-4 pb-12 pt-28 sm:min-h-[300px] sm:px-6 sm:pt-32 lg:min-h-[340px] lg:px-8">
        <div className="max-w-[780px]">
          <h1 className="text-[38px] font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-[48px] lg:text-[56px]">
            {title}
          </h1>

          <nav aria-label="Breadcrumb trail" className="mt-3.5">
            <ol className="flex flex-wrap items-center gap-1.5 text-[15px] font-medium sm:text-[16px]">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="text-white/95 transition-colors duration-200 hover:text-[#B9CFFF]"
                >
                  {home}
                </Link>
              </li>

              <li className="inline-flex items-center gap-1.5">
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-white/75"
                />
                {isDetailPage ? (
                  <Link
                    href={currentLink}
                    className="text-white/95 transition-colors duration-200 hover:text-[#B9CFFF]"
                  >
                    {current}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-white">
                    {current}
                  </span>
                )}
              </li>

              {isDetailPage && detail && (
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/75"
                  />
                  <span aria-current="page" className="font-semibold text-white">
                    {detail}
                  </span>
                </li>
              )}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
