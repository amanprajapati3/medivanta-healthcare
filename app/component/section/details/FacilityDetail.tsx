"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, MessageCircle, Plus } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";
import CtaBanner from "../../common/CtaBanner";

type Facility = (typeof site.facilities.categories)[number];
type FacilityDetails = (typeof site.facilities.details)[number];

export default function FacilityDetail({
  facility,
  detail,
}: {
  facility: Facility;
  detail: FacilityDetails;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState(
    facility.image || site.facilities.image
  );
  const tab = detail.tabs[activeTab];
  const gallery = Array.from(
    new Set([
      facility.image || site.facilities.image,
      site.facilities.image,
      ...site.facilities.galleryImages,
    ])
  ).slice(0, 3);

  return (
    <>
    <main className="bg-[#F3F7FE] py-8 sm:py-12">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <ScrollReveal direction="left" distance={35} duration={650}>
              <div>
                <div className="group relative h-[270px] overflow-hidden rounded-2xl bg-[#9ABEFF] shadow-[0_14px_36px_rgba(11,42,111,0.12)] sm:h-[390px]">
                  <Image
                    key={selectedImage}
                    src={selectedImage}
                    alt={facility.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 570px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {gallery.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      aria-label={`Show ${facility.title} image ${index + 1}`}
                      aria-pressed={selectedImage === image}
                      onClick={() => setSelectedImage(image)}
                      className={`group relative h-16 overflow-hidden rounded-xl bg-[#9ABEFF] shadow-sm ring-offset-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6BFF] sm:h-20 ${
                        selectedImage === image
                          ? "ring-2 ring-[#1D6BFF]"
                          : "ring-1 ring-transparent"
                      }`}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 30vw, 180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100} distance={35} duration={650}>
              <div>
                <span className="inline-flex rounded-full bg-[#E4EEFF] px-3.5 py-1.5 text-sm font-bold text-[#1D6BFF]">
                  {detail.badge}
                </span>
                <h2 className="mt-3 text-4xl font-extrabold leading-tight text-[#0B2A6F] sm:text-5xl">
                  {facility.title}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                  {facility.description}
                </p>
                <ul className="mt-5 space-y-3">
                  {detail.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-base leading-7 text-slate-600"
                    >
                      <Check className="mt-1 h-5 w-5 shrink-0 text-[#1D6BFF]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={site.facilities.detailActions.enquireHref}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#1D6BFF] px-5 py-3 text-base font-bold text-white shadow-[0_8px_20px_rgba(29,107,255,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B2A6F] hover:shadow-[0_14px_28px_rgba(29,107,255,0.32)]"
                  >
                    {site.facilities.detailActions.enquireLabel}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href={site.facilities.detailActions.infoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#BBD3FF] bg-white px-5 py-3 text-base font-bold text-[#1D6BFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#1D6BFF] hover:bg-[#EAF1FF]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {site.facilities.detailActions.infoLabel}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" distance={24} duration={600}>
            <section
              id="facility-details"
              className="mt-8 overflow-hidden rounded-2xl border border-[#E4ECF8] bg-white p-4 shadow-[0_12px_32px_rgba(11,42,111,0.08)] sm:p-6"
            >
              <div
                role="tablist"
                aria-label={`${facility.title} details`}
                className="flex flex-wrap gap-2 border-b border-[#E7EDF7] pb-4"
              >
                {detail.tabs.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === index}
                    onClick={() => setActiveTab(index)}
                    className={`rounded-full border px-4 py-2 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                      activeTab === index
                        ? "border-[#1D6BFF] bg-[#1D6BFF] text-white shadow-[0_6px_16px_rgba(29,107,255,0.2)]"
                        : "border-[#DDE7F7] bg-white text-[#0B2A6F] hover:border-[#1D6BFF] hover:text-[#1D6BFF]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div role="tabpanel" className="pt-4">
                <p className="text-base leading-7 text-slate-600">
                  {tab.description}
                </p>
                <dl className="mt-4 divide-y divide-[#E7EDF7]">
                  {tab.specs.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid gap-1 py-3 text-base sm:grid-cols-[minmax(0,1fr)_1.4fr] sm:gap-4"
                    >
                      <dt className="rounded-md bg-[#F4F7FC] px-3 py-2 font-bold text-[#0B2A6F]">
                        {label}
                      </dt>
                      <dd className="px-3 py-2 text-slate-600">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </ScrollReveal>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {site.facilities.categories
              .filter((item) => item.id !== facility.id)
              .slice(0, 4)
              .map((item, index) => (
                <ScrollReveal
                  key={item.id}
                  direction="up"
                  delay={index * 60}
                  distance={20}
                  duration={500}
                >
                  <Link
                    href={item.slug}
                    className="group flex h-full items-center justify-between rounded-xl border border-[#E1EAF7] bg-white p-4 text-base font-bold text-[#0B2A6F] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BBD3FF] hover:text-[#1D6BFF] hover:shadow-lg"
                  >
                    {item.title}
                    <Plus className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-90" />
                  </Link>
                </ScrollReveal>
              ))}
          </div>
        </div>
    </main>
    <CtaBanner/>
    </>
  );
}
