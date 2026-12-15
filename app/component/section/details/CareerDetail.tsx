import { Check } from "lucide-react";
import { site } from "@/data";
import Breadcrumb from "../../common/Breadcrumb";
import ScrollReveal from "../../common/ScrollReveal";
import ApplicationForm from "./ApplicationForm";

type Job = (typeof site.career.jobs)[number];
type JobDetails = (typeof site.career.details)[number];

function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-base leading-7 text-slate-600"
        >
          <Check className="mt-1 h-5 w-5 shrink-0 text-[#1D6BFF]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CareerDetail({
  job,
  detail,
}: {
  job: Job;
  detail: JobDetails;
}) {
  return (
    <>
      <Breadcrumb
        title={job.title}
        current={site.career.breadcrumb.current}
        currentHref="/career"
        detail={job.title}
        home={site.career.breadcrumb.home}
        bgImage={site.career.breadcrumb.bgImage}
      />
      <main className="bg-[#F3F7FE] py-8 sm:py-12">
        <div className="mx-auto grid max-w-[1300px] items-start gap-5 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-7 lg:px-8">
          <article className="rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_12px_32px_rgba(11,42,111,0.08)] sm:p-7">
            <ScrollReveal direction="up" distance={20} duration={500}>
              <h2 className="text-3xl font-extrabold leading-tight text-[#0B2A6F] sm:text-4xl">
                {job.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {[job.location, job.type, `${job.experience}${site.career.detailLabels.experienceSuffix}`].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#EAF1FF] px-3 py-1 text-sm font-bold text-[#1D6BFF]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={80} distance={20} duration={500}>
              <section className="mt-6">
                <h3 className="text-lg font-extrabold text-[#0B2A6F]">{site.career.detailLabels.overview}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600 ">
                  {detail.overview}
                </p>
              </section>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={120} distance={20} duration={500}>
              <section className="mt-5">
                <h3 className="text-lg font-extrabold text-[#0B2A6F]">{site.career.detailLabels.description}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600 ">
                  {detail.description}
                </p>
              </section>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={160} distance={20} duration={500}>
              <section className="mt-5">
                <h3 className="text-lg font-extrabold text-[#0B2A6F]">
                  {site.career.detailLabels.responsibilities}
                </h3>
                <DetailList items={detail.responsibilities} />
              </section>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200} distance={20} duration={500}>
              <section className="mt-5">
                <h3 className="text-lg font-extrabold text-[#0B2A6F]">{site.career.detailLabels.requirements}</h3>
                <DetailList items={detail.requirements} />
              </section>
            </ScrollReveal>
          </article>
          <div className="lg:sticky lg:top-24">
            <ScrollReveal direction="up" delay={120} distance={24} duration={550}>
              <ApplicationForm jobTitle={job.title} />
            </ScrollReveal>
          </div>
        </div>
      </main>
    </>
  );
}
