import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { site } from "@/data";

const contactIcons: Record<string, React.ReactNode> = {
  "map-pin": <MapPin className="h-4 w-4" />,
  phone: <Phone className="h-4 w-4" />,
  mail: <Mail className="h-4 w-4" />,
};

const socialIcons: Record<string, React.ReactNode> = {
  facebook: <FaFacebookF className="h-4 w-4" />,
  twitter: <FaXTwitter className="h-4 w-4" />,
  linkedin: <FaLinkedinIn className="h-4 w-4" />,
  youtube: <FaYoutube className="h-4 w-4" />,
};

export default function Footer() {
  const data = site.footer;
  const contact = data.footerContact;
  const contactRows = [contact.address, contact.phone, contact.email];

  return (
    <footer className="w-full bg-[#0B2A6F] text-white">
      <div className="mx-auto max-w-[1300px] px-4 pb-6 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_1.8fr_1.45fr] lg:gap-8">
          {/* Brand + Tagline + Social Icons */}
          <div>
            <Link href="/" aria-label={data.siteName} className="inline-block">
              <Image
                src={data.logoImage}
                alt={data.siteName}
                width={200}
                height={50}
                className="h-11 w-auto sm:h-12"
              />
            </Link>
            <p className="mt-3 text-[15px] font-medium text-white/80 sm:text-[16px]">
              {data.tagline}
            </p>

            {data.socialLinks?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {data.socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B2A6F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D6BFF] hover:text-white"
                  >
                    {socialIcons[s.icon]}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links & Resources: Same row below md (grid-cols-2) */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8">
            {data.columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[18px] font-bold text-white">{col.title}</h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[16px] text-white/80 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Side Contact Info */}
          <div>
            <h4 className="text-[18px] font-bold text-white">{contact.title}</h4>
            <ul className="mt-5 space-y-4">
              {contactRows.map((row) => {
                const href =
                  "href" in row && typeof row.href === "string" ? row.href : undefined;

                const content = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#9EC0FF] ring-1 ring-white/15 transition-all duration-300 group-hover/contact:-translate-y-0.5 group-hover/contact:bg-[#1D6BFF] group-hover/contact:text-white">
                      {contactIcons[row.icon]}
                    </span>
                    <span className="pt-1 text-[15.5px] leading-snug text-white/85 transition-colors duration-300 group-hover/contact:text-white">
                      {row.value}
                    </span>
                  </>
                );

                return (
                  <li key={row.icon}>
                    {href ? (
                      <a
                        href={href}
                        className="group/contact flex items-start gap-3 transition-colors"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group/contact flex items-start gap-3">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[14px] text-white/80 sm:text-[15px]">
            {data.copyright}{" "}
            <a href={data.href} className="hover:text-white">
              {data.suffix}
            </a>
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-y-2 text-[14px] text-white/80 sm:text-[15px]">
            {data.legalLinks.map((link, i) => (
              <li key={link.label} className="flex items-center">
                {i !== 0 && (
                  <span className="mx-3 h-4 w-px bg-white/30" aria-hidden="true" />
                )}
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}