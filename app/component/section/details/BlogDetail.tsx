import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, UserRound } from "lucide-react";
import { site } from "@/data";
import Breadcrumb from "../../common/Breadcrumb";
import ScrollReveal from "../../common/ScrollReveal";
import CtaBanner from "../../common/CtaBanner";

type Post = (typeof site.blog.posts)[number];
type PostDetails = (typeof site.blog.details)[number];

export default function BlogDetail({
  post,
  detail,
}: {
  post: Post;
  detail: PostDetails;
}) {
  const recentPosts = site.blog.posts.filter((item) => item.id !== post.id);

  return (
    <>
      <Breadcrumb
        title={post.title}
        current={site.blog.breadcrumb.current}
        currentHref="/blog"
        detail={post.title}
        home={site.blog.breadcrumb.home}
        bgImage={site.blog.breadcrumb.bgImage}
      />
      <main className="bg-[#F3F7FE] py-8 sm:py-12">
        <div className="mx-auto grid max-w-[1300px] items-start gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-8 lg:px-8">
          <article className="min-w-0 rounded-2xl border border-[#E5ECF7] bg-white p-4 shadow-[0_12px_32px_rgba(11,42,111,0.08)] sm:p-6">
            <ScrollReveal direction="up" distance={22} duration={550}>
              <div className="group relative h-[220px] overflow-hidden rounded-xl bg-[#9ABEFF] sm:h-[340px]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={80} distance={20} duration={500}>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-3 py-1 text-sm font-semibold text-[#1D6BFF]">
                  <CalendarDays className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-3 py-1 text-sm font-semibold text-[#1D6BFF]">
                  <UserRound className="h-4 w-4" />
                  {detail.author}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-3 py-1 text-sm font-semibold text-[#1D6BFF]">
                  <Clock3 className="h-4 w-4" />
                  {detail.readTime}
                </span>
              </div>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                {detail.intro}
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={140} distance={20} duration={500}>
              <ol className="mt-5 space-y-4">
                {detail.sections.map((section, index) => (
                  <li key={section.title} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E7F0FF] text-base font-extrabold text-[#1D6BFF] transition-all duration-300 hover:scale-110 hover:bg-[#1D6BFF] hover:text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0B2A6F]">
                        {section.title}
                      </h2>
                      <p className="mt-1 text-base leading-7 text-slate-600">
                        {section.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200} distance={20} duration={500}>
              <blockquote className="mt-5 rounded-xl border-l-4 border-[#1D6BFF] bg-[#EDF4FF] px-4 py-3 font-bold text-[#0B2A6F]">
                “{detail.quote}”
              </blockquote>
            </ScrollReveal>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <ScrollReveal direction="up" delay={100} distance={22} duration={550}>
              <section className="rounded-2xl border border-[#E5ECF7] bg-white p-5 shadow-[0_10px_28px_rgba(11,42,111,0.07)]">
                <h2 className="text-lg font-extrabold text-[#0B2A6F]">{site.blog.recentPostsTitle}</h2>
                <ul className="mt-3 divide-y divide-[#EDF2FA]">
                  {recentPosts.slice(0, 3).map((recent) => (
                    <li key={recent.id}>
                      <Link
                        href={`/${recent.slug}`}
                        className="group flex items-center gap-3 py-3 text-base font-medium leading-6 text-slate-600 transition-colors hover:text-[#1D6BFF]"
                      >
                        <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#E8F0FF]">
                          <Image
                            src={recent.image}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </span>
                        <span className="flex-1">{recent.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={180} distance={22} duration={550}>
              <div className="rounded-2xl bg-gradient-to-br from-[#0B2A6F] to-[#1D6BFF] p-5 text-white shadow-[0_14px_30px_rgba(29,107,255,0.24)] transition-transform duration-300 hover:-translate-y-1">
                <h2 className="text-lg font-extrabold">{site.blog.detailCta.title}</h2>
                <p className="mt-2 text-base leading-7 text-white/85">
                  {site.blog.detailCta.description}
                </p>
                <Link
                  href={site.blog.detailCta.buttonHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-base font-bold text-[#0B2A6F] transition-all hover:bg-[#DCEAFF] hover:shadow-lg"
                >
                  {site.blog.detailCta.buttonLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </main>
      <CtaBanner/>
    </>
  );
}
