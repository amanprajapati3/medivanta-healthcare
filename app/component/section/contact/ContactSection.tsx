"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

const contactIcons = {
  phone: Phone,
  mail: Mail,
  "map-pin": MapPin,
};

export default function ContactSection() {
  const data = site.contact;
  const agreement = data.form.agreement;
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!agreed) return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

    window.location.href = `mailto:${data.form.recipient}?subject=${encodeURIComponent(
      `${subject}${data.form.subjectSuffix}`,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="relative w-full overflow-x-clip bg-white py-8 sm:py-10 md:py-14">
      <div className="pointer-events-none absolute -right-24 top-12 h-64 w-64 rounded-full bg-[#E4EEFF]/75 blur-3xl sm:h-80 sm:w-80" />

      <div className="relative mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Info + Right Contact Form aligned at the top */}
        <div className="grid grid-cols-1 items-start gap-7 sm:gap-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <ScrollReveal direction="up" className="w-full min-w-0">
            <div className="flex w-full min-w-0 flex-col justify-start">
              <span className="inline-flex w-fit rounded-full border border-[#BBD3FF] bg-[#E6EFFF] px-4 py-1.5 text-[12px] font-semibold tracking-wide text-[#1D6BFF] sm:text-[13px]">
                {data.badge}
              </span>
              <h2 className="mt-3.5 break-words text-[26px] font-extrabold leading-[1.18] tracking-tight text-[#0B2A6F] sm:mt-4 sm:text-[36px] lg:text-[40px]">
                {data.title}
              </h2>
              <p className="mt-2.5 max-w-[500px] text-[15px] leading-relaxed text-slate-600 sm:mt-3 sm:text-[17px]">
                {data.description}
              </p>

              <ul className="mt-6 w-full space-y-3 sm:mt-7 sm:space-y-3.5">
                {data.contactItems.map((item, index) => {
                  const Icon =
                    contactIcons[item.icon as keyof typeof contactIcons];
                  return (
                    <li key={item.icon} className="w-full min-w-0">
                      <ScrollReveal direction="up" delay={index * 70} className="w-full min-w-0">
                        <a
                          href={item.href}
                          target={
                            item.href.startsWith("https://")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            item.href.startsWith("https://")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#E4EEFC] bg-[#F8FBFF] p-3.5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#BBD3FF] hover:bg-[#EDF4FF] hover:shadow-[0_10px_24px_rgba(23,103,232,0.12)] sm:gap-4 sm:p-4"
                        >
                          <span className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F0FF] text-[#1767E8] ring-1 ring-[#D2E3FF] transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-[#1767E8] group-hover:text-white group-hover:ring-[#1767E8] group-hover:shadow-[0_8px_18px_rgba(23,103,232,0.25)] sm:h-12 sm:w-12">
                              <Icon aria-hidden="true" className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block break-words text-[14px] font-bold text-[#0B2A6F] transition-colors duration-300 group-hover:text-[#1767E8] sm:text-[15px]">
                                {item.value}
                              </span>
                              <span className="mt-0.5 block break-words text-[12.5px] text-slate-500 transition-colors duration-300 group-hover:text-slate-600 sm:text-[13px]">
                                {item.detail}
                              </span>
                            </span>
                          </span>

                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[#7BA8F7] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-[#1767E8]"
                          />
                        </a>
                      </ScrollReveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" className="w-full min-w-0">
            <div className="w-full min-w-0 rounded-[22px] border border-[#E0EAF8] bg-white p-4 shadow-[0_14px_40px_rgba(11,42,111,0.09)] sm:rounded-[24px] sm:p-7">
              <h3 className="text-[20px] font-extrabold tracking-tight text-[#0B2A6F] sm:text-[22px]">
                {data.form.title}
              </h3>
              <form className="mt-4 space-y-3.5 sm:mt-5" onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="contact-name">
                  {data.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={data.form.nameLabel}
                  required
                  className="h-12 w-full min-w-0 max-w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-4 text-[16px] text-[#153365] outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-[#A4C5FB] hover:bg-white focus:border-[#1D6BFF] focus:bg-white focus:ring-4 focus:ring-[#1D6BFF]/12 sm:text-[14px]"
                />

                <label className="sr-only" htmlFor="contact-email">
                  {data.form.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={data.form.emailLabel}
                  required
                  className="h-12 w-full min-w-0 max-w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-4 text-[16px] text-[#153365] outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-[#A4C5FB] hover:bg-white focus:border-[#1D6BFF] focus:bg-white focus:ring-4 focus:ring-[#1D6BFF]/12 sm:text-[14px]"
                />

                <label className="sr-only" htmlFor="contact-subject">
                  {data.form.subjectLabel}
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  defaultValue=""
                  required
                  className="h-12 w-full min-w-0 max-w-full rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-4 text-[16px] text-[#153365] outline-none transition-all duration-200 hover:border-[#A4C5FB] hover:bg-white focus:border-[#1D6BFF] focus:bg-white focus:ring-4 focus:ring-[#1D6BFF]/12 sm:text-[14px]"
                >
                  <option value="" disabled>
                    {data.form.subjectLabel}
                  </option>
                  {data.form.subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="contact-message">
                  {data.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder={data.form.messageLabel}
                  required
                  rows={4}
                  className="w-full min-w-0 max-w-full resize-y rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] px-4 py-3 text-[16px] text-[#153365] outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-[#A4C5FB] hover:bg-white focus:border-[#1D6BFF] focus:bg-white focus:ring-4 focus:ring-[#1D6BFF]/12 sm:text-[14px]"
                />

                <div className="pt-0.5">
                  <label
                    htmlFor="contact-terms"
                    className="group flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-600 sm:text-[13px]"
                  >
                    <input
                      id="contact-terms"
                      name="termsAccepted"
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#C3D7F7] text-[#1767E8] accent-[#1767E8] transition duration-200 focus:ring-2 focus:ring-[#1D6BFF]/30"
                    />
                    <span className="min-w-0 break-words">
                      {agreement.prefix}{" "}
                      <Link
                        href={agreement.termsHref}
                        className="font-semibold text-[#1767E8] underline decoration-[#9EC0FA] underline-offset-2 transition-colors hover:text-[#0B2A6F] hover:decoration-[#0B2A6F]"
                      >
                        {agreement.termsLabel}
                      </Link>{" "}
                      {agreement.connector}{" "}
                      <Link
                        href={agreement.privacyHref}
                        className="font-semibold text-[#1767E8] underline decoration-[#9EC0FA] underline-offset-2 transition-colors hover:text-[#0B2A6F] hover:decoration-[#0B2A6F]"
                      >
                        {agreement.privacyLabel}
                      </Link>
                      .
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1767E8] px-6 text-[16px] font-bold text-white shadow-[0_8px_20px_rgba(29,107,255,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A6F] hover:shadow-[0_12px_24px_rgba(11,42,111,0.25)] sm:w-auto"
                >
                  {data.form.buttonLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>

        {/* Full-Width Map Below Both Columns */}
        <ScrollReveal direction="up" delay={100} className="mt-8 w-full min-w-0 sm:mt-10">
          <div className="w-full overflow-hidden rounded-[22px] border border-[#DCE7F7] bg-white shadow-[0_12px_30px_rgba(11,42,111,0.09)]">
            <iframe
              title={data.map.title}
              src={data.map.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[240px] w-full max-w-full border-0 sm:h-[320px] lg:h-[360px]"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}