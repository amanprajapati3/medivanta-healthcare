"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Upload } from "lucide-react";
import { site } from "@/data";

export default function ApplicationForm({ jobTitle }: { jobTitle: string }) {
  const data = site.career.applicationForm;
  const [resumeName, setResumeName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Application: ${jobTitle}`);
    const body = encodeURIComponent(
      [
        `Role: ${jobTitle}`,
        `Name: ${formData.get("fullName")}`,
        `Email: ${formData.get("email")}`,
        `Phone: ${formData.get("phone")}`,
        `Resume file to attach: ${resumeName || "Not provided"}`,
        "",
        "Cover letter:",
        formData.get("coverLetter"),
      ].join("\n")
    );
    setMessage(data.successMessage);
    window.location.href = `mailto:${data.recipient}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E3EBF8] bg-white p-5 shadow-[0_12px_32px_rgba(11,42,111,0.08)] sm:p-6"
    >
      <h2 className="text-2xl font-extrabold text-[#0B2A6F]">
        {data.title}
      </h2>
      <div className="mt-4 space-y-3.5">
        <label className="block text-sm font-bold text-[#0B2A6F]">
          {data.fields.fullName.label}
          <input
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder={data.fields.fullName.placeholder}
            className="mt-1.5 w-full rounded-lg border border-[#DCE7F7] bg-[#F8FAFE] px-3 py-2.5 text-base font-normal text-slate-700 outline-none transition focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/15"
          />
        </label>
        <label className="block text-sm font-bold text-[#0B2A6F]">
          {data.fields.email.label}
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={data.fields.email.placeholder}
            className="mt-1.5 w-full rounded-lg border border-[#DCE7F7] bg-[#F8FAFE] px-3 py-2.5 text-base font-normal text-slate-700 outline-none transition focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/15"
          />
        </label>
        <label className="block text-sm font-bold text-[#0B2A6F]">
          {data.fields.phone.label}
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder={data.fields.phone.placeholder}
            className="mt-1.5 w-full rounded-lg border border-[#DCE7F7] bg-[#F8FAFE] px-3 py-2.5 text-base font-normal text-slate-700 outline-none transition focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/15"
          />
        </label>
        <label         className="group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#9FC0FF] bg-[#F8FAFE] px-4 py-4 text-center text-sm text-slate-500 transition-colors hover:border-[#1D6BFF] hover:bg-[#EEF4FF]">
          <Upload className="mb-1.5 h-6 w-6 text-[#1D6BFF] transition-transform group-hover:-translate-y-1" />
          <span className="font-semibold text-[#0B2A6F]">
            {resumeName || data.resumeLabel}
          </span>
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            onChange={(event) =>
              setResumeName(event.currentTarget.files?.[0]?.name ?? "")
            }
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </label>
        <label className="block text-sm font-bold text-[#0B2A6F]">
          {data.coverLetterLabel}
          <textarea
            name="coverLetter"
            rows={4}
            required
            placeholder={data.coverLetterPlaceholder}
            className="mt-1.5 w-full resize-y rounded-lg border border-[#DCE7F7] bg-[#F8FAFE] px-3 py-2.5 text-base font-normal text-slate-700 outline-none transition focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/15"
          />
        </label>
      </div>
      <button
        type="submit"
        className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D6BFF] px-5 py-3 text-base font-bold text-white shadow-[0_8px_20px_rgba(29,107,255,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B2A6F] hover:shadow-[0_14px_28px_rgba(29,107,255,0.32)]"
      >
        {data.submitLabel}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
      {message && (
        <p role="status" className="mt-3 text-sm leading-6 text-slate-600">
          {message}
        </p>
      )}
      <p className="mt-3 text-sm leading-6 text-slate-500">{data.note}</p>
    </form>
  );
}
