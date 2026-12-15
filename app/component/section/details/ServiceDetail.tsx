import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock3, Phone, Sparkles } from "lucide-react";
import { site } from "@/data";
import Breadcrumb from "../../common/Breadcrumb";
import ScrollReveal from "../../common/ScrollReveal";

type Service = (typeof site.service.services)[number];
type ServiceDetails = (typeof site.service.details)[number];

export default function ServiceDetail({
  service,
  detail,
}: {
  service: Service;
  detail: ServiceDetails;
}) {
  const content = site.service.detailContent;
  return (
    <>
      <Breadcrumb
        title={service.title}
        current={site.service.breadcrumb.current}
        currentHref="/service"
        detail={service.title}
        home={site.service.breadcrumb.home}
        bgImage={site.service.breadcrumb.bgImage}
      />
      <main className="bg-[#F3F7FE] py-8 sm:py-12">
        <div className="mx-auto grid max-w-[1300px] gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8 lg:px-8">
          <article className="min-w-0">
            <ScrollReveal direction="up" distance={22} duration={550}>
              <div className="group relative h-[230px] overflow-hidden rounded-2xl bg-[#9ABEFF] shadow-[0_14px_36px_rgba(11,42,111,0.12)] sm:h-[340px] lg:h-[390px]">
                <Image
                  src={detail.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09245E]/30 to-transparent" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={80} distance={20} duration={500}>
              <div className="mt-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E3EDFF] px-3.5 py-1.5 text-sm font-bold uppercase tracking-wide text-[#1D6BFF]">
                  <Clock3 className="h-4 w-4" />
                  {content.careBadge}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0B2A6F] sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={140} distance={20} duration={500}>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {detail.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-base leading-7 text-slate-600"
                  >
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#1D6BFF]" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200} distance={20} duration={500}>
              <h3 className="mt-8 text-2xl font-extrabold text-[#0B2A6F]">
                {content.offerTitle}
              </h3>
            </ScrollReveal>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {detail.offers.map((offer, index) => (
                <ScrollReveal
                  key={offer.title}
                  direction="up"
                  delay={index * 60}
                  distance={20}
                  duration={500}
                >
                  <div className="group h-full rounded-2xl border border-[#E3EBF8] bg-white p-4 shadow-[0_8px_24px_rgba(11,42,111,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#BBD3FF] hover:shadow-[0_16px_34px_rgba(29,107,255,0.14)]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F0FF] text-[#1D6BFF] transition-colors duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white">
                      <Check className="h-5 w-5" />
                    </span>
                    <h4 className="mt-3 text-base font-bold text-[#0B2A6F] transition-colors group-hover:text-[#1D6BFF]">
                      {offer.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">
                      {offer.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {detail.process?.length > 0 && (
              <>
                <ScrollReveal direction="up" delay={80} distance={20} duration={500}>
                  <h3 className="mt-10 text-2xl font-extrabold text-[#0B2A6F]">
                    {content.processTitle || "How It Works"}
                  </h3>
                  <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">
                    {content.processDescription}
                  </p>
                </ScrollReveal>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {detail.process.map((step, index) => (
                    <ScrollReveal
                      key={step.title}
                      direction="up"
                      delay={index * 70}
                      distance={20}
                      duration={500}
                    >
                      <div className="group relative h-full overflow-hidden rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_8px_24px_rgba(11,42,111,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#BBD3FF] hover:shadow-[0_16px_34px_rgba(29,107,255,0.14)]">
                        <div className="flex items-start gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D6BFF] text-sm font-extrabold text-white shadow-[0_8px_18px_rgba(29,107,255,0.25)]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <h4 className="text-base font-bold text-[#0B2A6F] transition-colors group-hover:text-[#1D6BFF]">
                              {step.title}
                            </h4>
                            <p className="mt-1.5 text-sm leading-6 text-slate-500">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </>
            )}

            {detail.products?.length > 0 && (
              <>
                <ScrollReveal direction="up" delay={80} distance={20} duration={500}>
                  <h3 className="mt-10 text-2xl font-extrabold text-[#0B2A6F]">
                    {content.productsTitle || "Pharmaceutical Products"}
                  </h3>
                  <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">
                    {content.productsDescription}
                  </p>
                </ScrollReveal>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {detail.products.map((product, index) => (
                    <ScrollReveal
                      key={product.name}
                      direction="up"
                      delay={index * 70}
                      distance={20}
                      duration={500}
                    >
                      <div className="group flex h-full gap-4 rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_8px_24px_rgba(11,42,111,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#BBD3FF] hover:shadow-[0_16px_34px_rgba(29,107,255,0.14)]">
                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#1D6BFF] transition-colors duration-300 group-hover:bg-[#1D6BFF] group-hover:text-white">
                          <Sparkles className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-bold text-[#0B2A6F] transition-colors group-hover:text-[#1D6BFF]">
                              {product.name}
                            </h4>
                            {product.tag && (
                              <span className="rounded-full bg-[#EDF4FF] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1D6BFF]">
                                {product.tag}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm leading-6 text-slate-500">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </>
            )}
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <ScrollReveal direction="up" delay={100} distance={22} duration={550}>
              <nav
                aria-label="All services"
                className="rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_10px_28px_rgba(11,42,111,0.07)]"
              >
                <h2 className="text-lg font-extrabold text-[#0B2A6F]">{content.allServicesTitle}</h2>
                <ul className="mt-3 divide-y divide-[#EDF2FA]">
                  {site.service.services.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/service${item.slug}`}
                        aria-current={item.id === service.id ? "page" : undefined}
                        className="group flex items-center justify-between gap-3 py-2 text-base text-slate-600 transition-colors hover:text-[#1D6BFF] aria-[current=page]:font-bold aria-[current=page]:text-[#1D6BFF]"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={170} distance={22} duration={550}>
              <div className="rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_10px_28px_rgba(11,42,111,0.07)]">
                <h2 className="text-lg font-extrabold text-[#0B2A6F]">{content.contactCard.title}</h2>
                <a
                  href={content.contactCard.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-slate-600 transition-colors hover:text-[#1D6BFF]"
                >
                  <Phone className="h-5 w-5 text-[#1D6BFF]" />
                  {content.contactCard.phoneLabel}
                </a>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {content.contactCard.description}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={240} distance={22} duration={550}>
              <div className="rounded-2xl bg-gradient-to-br from-[#0B2A6F] to-[#1D6BFF] p-5 text-white shadow-[0_14px_30px_rgba(29,107,255,0.24)] transition-transform duration-300 hover:-translate-y-1">
                <h2 className="text-lg font-extrabold">{content.adviceCard.title}</h2>
                <p className="mt-2 text-base leading-7 text-white/85">
                  {content.adviceCard.description}
                </p>
                <Link
                  href={content.adviceCard.buttonHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-base font-bold text-[#0B2A6F] transition-all hover:bg-[#DCEAFF] hover:shadow-lg"
                >
                  {content.adviceCard.buttonLabel}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </main>
    </>
  );
}
