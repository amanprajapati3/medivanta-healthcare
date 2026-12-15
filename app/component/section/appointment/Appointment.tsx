"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Phone,
} from "lucide-react";
import { MedicalAppointmentData, SectionProps, site } from "@/data";
import ScrollReveal from "../../common/ScrollReveal";

interface AppointmentFormState {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  visitType: string;
  message: string;
  agreed: boolean;
}

export default function Appointment({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<MedicalAppointmentData>) {
  const content = data ?? site.appointment;
  const { form } = content;

  const [formState, setFormState] = useState<AppointmentFormState>({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    visitType: "",
    message: "",
    agreed: false,
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const { name, value, type } = target;
    if (errorMsg) setErrorMsg("");
    if (submitted) setSubmitted(false);
    if (type === "checkbox") {
      setFormState((prev) => ({ ...prev, [name]: (target as HTMLInputElement).checked }));
      return;
    }
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.agreed) {
      setErrorMsg(form.agreementError);
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const inputBase =
    "mt-2 h-12 w-full rounded-xl border border-[#DCE7F9] bg-white px-4 text-[14px] text-slate-800 placeholder:text-slate-400 transition-all duration-200 hover:border-[#9EC0FF] focus:border-[#1D6BFF] focus:outline-none focus:ring-4 focus:ring-[#1D6BFF]/12";

  const selectBase =
    "mt-2 h-12 w-full appearance-none rounded-xl border border-[#DCE7F9] bg-white pl-4 pr-10 text-[14px] font-medium transition-all duration-200 hover:border-[#9EC0FF] focus:border-[#1D6BFF] focus:outline-none focus:ring-4 focus:ring-[#1D6BFF]/12";

  return (
    <section
      id="appointment"
      className={`relative w-full overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#EBF2FF]/80 to-[#F4F8FF] py-8 md:py-12 ${className}`}
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#1D6BFF]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#60A5FA]/15 blur-3xl" />

      <div className={`relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ScrollReveal direction="up" delay={0} distance={20} duration={500}>
              <span className="inline-flex items-center rounded-full bg-[#DCEAFF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1D6BFF]">
                {content.badge}
              </span>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={70} distance={20} duration={500}>
              <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#0B2A6F] sm:text-[36px] lg:text-[40px]">
                {content.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={140} distance={20} duration={500}>
              <p className="mt-3.5 max-w-[440px] text-[15px] leading-[1.7] text-slate-600 sm:text-[16px]">
                {content.description}
              </p>
            </ScrollReveal>

            <div className="mt-7 space-y-4">
              {content.highlights.map((item, idx) => (
                <ScrollReveal key={item.id} direction="up" delay={200 + idx * 80} distance={18} duration={500}>
                  <div className="group/item flex items-start gap-3.5 rounded-2xl p-2 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/75 hover:shadow-[0_8px_24px_rgba(11,42,111,0.06)]">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEAFF] text-[#1D6BFF] transition-all duration-300 group-hover/item:scale-105 group-hover/item:bg-[#1D6BFF] group-hover/item:text-white">
                      <Check strokeWidth={2.5} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#0B2A6F]">{item.title}</h3>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-slate-500">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal direction="up" delay={440} distance={18} duration={500}>
              <div className="mt-8 rounded-2xl border border-[#DCE9FF] bg-white/80 p-5 shadow-[0_10px_28px_rgba(11,42,111,0.06)] backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1D6BFF] text-white shadow-[0_8px_18px_rgba(29,107,255,0.25)]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#0B2A6F]">{content.infoCard.title}</h3>
                    <a href={content.infoCard.phoneHref} className="mt-1 inline-block text-lg font-extrabold text-[#1D6BFF] transition-colors hover:text-[#0B2A6F]">
                      {content.infoCard.phoneLabel}
                    </a>
                    <p className="mt-1.5 flex items-start gap-2 text-[13.5px] leading-relaxed text-slate-500">
                      <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6BFF]" />
                      <span>{content.infoCard.note}</span>
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal direction="up" delay={120} distance={24} duration={550}>
              <div className="rounded-3xl border border-[#E2ECFC] bg-white p-6 shadow-[0_18px_45px_rgba(11,42,111,0.07)] transition-all duration-300 hover:border-[#B6D1FF] hover:shadow-[0_24px_56px_rgba(29,107,255,0.12)] sm:p-8 lg:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1D6BFF]">
                    <CalendarDays className="h-5 w-5" />
                  </span>
                  <h3 className="text-[22px] font-extrabold tracking-tight text-[#0B2A6F] sm:text-[24px]">
                    {form.heading}
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="appt-fullName" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.fullName.label}</label>
                      <input id="appt-fullName" name="fullName" type="text" required={form.fields.fullName.required} placeholder={form.fields.fullName.placeholder} value={formState.fullName} onChange={handleChange} className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="appt-email" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.email.label}</label>
                      <input id="appt-email" name="email" type="email" required={form.fields.email.required} placeholder={form.fields.email.placeholder} value={formState.email} onChange={handleChange} className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="appt-phone" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.phone.label}</label>
                      <input id="appt-phone" name="phone" type="tel" required={form.fields.phone.required} placeholder={form.fields.phone.placeholder} value={formState.phone} onChange={handleChange} className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="appt-dob" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.dob.label}</label>
                      <input id="appt-dob" name="dob" type="date" required={form.fields.dob.required} value={formState.dob} onChange={handleChange} className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="appt-gender" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.gender.label}</label>
                      <div className="relative">
                        <select id="appt-gender" name="gender" required={form.fields.gender.required} value={formState.gender} onChange={handleChange} className={`${selectBase} ${formState.gender ? "text-slate-800" : "text-[#0B2A6F]"}`}>
                          <option value="" disabled>{form.fields.gender.placeholder}</option>
                          {form.fields.gender.options.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2A6F]" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="appt-department" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.department.label}</label>
                      <div className="relative">
                        <select id="appt-department" name="department" required={form.fields.department.required} value={formState.department} onChange={handleChange} className={`${selectBase} ${formState.department ? "text-slate-800" : "text-[#0B2A6F]"}`}>
                          <option value="" disabled>{form.fields.department.placeholder}</option>
                          {form.fields.department.options.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2A6F]" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="appt-doctor" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.doctor.label}</label>
                      <div className="relative">
                        <select id="appt-doctor" name="doctor" required={form.fields.doctor.required} value={formState.doctor} onChange={handleChange} className={`${selectBase} ${formState.doctor ? "text-slate-800" : "text-[#0B2A6F]"}`}>
                          <option value="">{form.fields.doctor.placeholder}</option>
                          {form.fields.doctor.options.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2A6F]" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="appt-visitType" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.visitType.label}</label>
                      <div className="relative">
                        <select id="appt-visitType" name="visitType" required={form.fields.visitType.required} value={formState.visitType} onChange={handleChange} className={`${selectBase} ${formState.visitType ? "text-slate-800" : "text-[#0B2A6F]"}`}>
                          <option value="" disabled>{form.fields.visitType.placeholder}</option>
                          {form.fields.visitType.options.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2A6F]" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="appt-date" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.date.label}</label>
                      <input id="appt-date" name="date" type="date" required={form.fields.date.required} value={formState.date} onChange={handleChange} className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="appt-time" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.time.label}</label>
                      <div className="relative">
                        <select id="appt-time" name="time" required={form.fields.time.required} value={formState.time} onChange={handleChange} className={`${selectBase} ${formState.time ? "text-slate-800" : "text-[#0B2A6F]"}`}>
                          <option value="" disabled>{form.fields.time.placeholder}</option>
                          {form.fields.time.options.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2A6F]" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="appt-message" className="block text-[13px] font-bold text-[#0B2A6F]">{form.fields.message.label}</label>
                    <textarea id="appt-message" name="message" rows={4} required={form.fields.message.required} placeholder={form.fields.message.placeholder} value={formState.message} onChange={handleChange} className="mt-2 w-full resize-none rounded-xl border border-[#DCE7F9] bg-white p-4 text-[14px] text-slate-800 placeholder:text-slate-400 transition-all duration-200 hover:border-[#9EC0FF] focus:border-[#1D6BFF] focus:outline-none focus:ring-4 focus:ring-[#1D6BFF]/12" />
                  </div>

                  <div className="pt-0.5">
                    <label htmlFor="appt-agreed" className="flex cursor-pointer items-start gap-3 rounded-xl p-1 transition-colors duration-200 hover:bg-[#F4F8FF]">
                      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                        <input id="appt-agreed" name="agreed" type="checkbox" checked={formState.agreed} onChange={handleChange} className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-[#C5D8F8] bg-white transition-all duration-200 hover:border-[#1D6BFF] checked:border-[#1D6BFF] checked:bg-[#1D6BFF] focus:outline-none focus:ring-4 focus:ring-[#1D6BFF]/15" />
                        <Check strokeWidth={3} className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity duration-150 peer-checked:opacity-100" />
                      </span>
                      <span className="text-[13px] leading-relaxed text-slate-600 sm:text-[13.5px]">
                        {form.agreement.prefix}{" "}
                        <Link href={form.agreement.termsHref} className="font-semibold text-[#1D6BFF] underline decoration-[#1D6BFF]/40 underline-offset-2 transition-colors duration-200 hover:text-[#0B2A6F]">{form.agreement.termsLabel}</Link>{" "}
                        {form.agreement.connector}{" "}
                        <Link href={form.agreement.privacyHref} className="font-semibold text-[#1D6BFF] underline decoration-[#1D6BFF]/40 underline-offset-2 transition-colors duration-200 hover:text-[#0B2A6F]">{form.agreement.privacyLabel}</Link>.
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-600">{errorMsg}</p>
                  )}
                  {submitted && (
                    <div role="status" className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{form.successMessage}</span>
                    </div>
                  )}

                  <button type="submit" className="group/btn flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D6BFF] px-6 text-[14.5px] font-bold text-white shadow-[0_10px_24px_rgba(29,107,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A6F] hover:shadow-[0_14px_30px_rgba(11,42,111,0.3)] active:translate-y-0">
                    <span>{form.submitLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
