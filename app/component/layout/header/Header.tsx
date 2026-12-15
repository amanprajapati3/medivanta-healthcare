"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/data";

interface NavChild {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

function Logo({
  siteName,
  src,
  className = "",
}: {
  siteName: string;
  src: string;
  className?: string;
}) {
  return (
    <Link href="/" aria-label={siteName} className={`shrink-0 ${className}`}>
      <Image
        src={src}
        alt={siteName}
        width={190}
        height={48}
        priority
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}

function normalizeRoute(href: string): string {
  const withoutHash = href.split("#")[0]?.split("?")[0] ?? "";
  if (!withoutHash) return "";
  if (withoutHash === "/") return "/";
  return withoutHash.endsWith("/") ? withoutHash.slice(0, -1) : withoutHash;
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMobileKey, setExpandedMobileKey] = useState<string | null>(null);

  const { site: siteInfo, nav } = site.header as {
    site: typeof site.header.site;
    nav: NavItem[];
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setExpandedMobileKey(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const currentPath = pathname ? normalizeRoute(pathname) : "";

  const isPathActive = (href: string) => {
    const target = normalizeRoute(href);
    if (!target || !currentPath) return false;
    if (target === "/") return currentPath === "/";
    return currentPath === target || currentPath.startsWith(`${target}/`);
  };

  const getActiveChild = (item: NavItem) =>
    item.children?.find((child) => isPathActive(child.href));

  const isParentActive = (item: NavItem) => {
    const activeChild = getActiveChild(item);
    if (activeChild) {
      // If a specific child route is active, let the child carry the active state
      // unless the active child shares the exact same route as the parent.
      return normalizeRoute(activeChild.href) === normalizeRoute(item.href);
    }
    return isPathActive(item.href);
  };

  const closeMenu = () => {
    setOpen(false);
    setExpandedMobileKey(null);
  };

  const toggleMobileSubmenu = (key: string) => {
    setExpandedMobileKey((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B2A6F]/95 shadow-[0_8px_30px_rgba(5,20,70,0.35)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1300px] items-center gap-3 px-4 sm:h-[84px] sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={siteInfo.ariaLabels.openMenu}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
          >
            <Menu className="h-7 w-7" />
          </button>

          <Logo siteName={siteInfo.siteName} src={siteInfo.logo.light} />

          <nav
            aria-label={siteInfo.ariaLabels.mainNav}
            className="ml-auto mr-auto hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {nav.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const parentActive = isParentActive(item);
              const hasActiveChild = Boolean(getActiveChild(item));

              if (!hasChildren) {
                const active = isPathActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative py-2 text-[16px] font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-[#5B9BFF] after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 ${
                      active
                        ? "text-white after:scale-x-100"
                        : "text-white/85 after:scale-x-0"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="group/nav relative py-2">
                  <Link
                    href={item.href}
                    aria-haspopup="menu"
                    className={`relative inline-flex items-center gap-1.5 py-1 text-[16px] font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-[#5B9BFF] after:transition-transform after:duration-300 hover:text-white group-hover/nav:text-white group-focus-within/nav:text-white hover:after:scale-x-100 group-hover/nav:after:scale-x-100 group-focus-within/nav:after:scale-x-100 ${
                      parentActive || hasActiveChild
                        ? "text-white after:scale-x-100"
                        : "text-white/85 after:scale-x-0"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover/nav:rotate-180 group-focus-within/nav:rotate-180" />
                  </Link>

                  <div
                    role="menu"
                    className="pointer-events-none invisible absolute left-0 top-full z-50 min-w-[235px] translate-y-2 opacity-0 transition-all duration-200 ease-out group-hover/nav:pointer-events-auto group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:pointer-events-auto group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100"
                  >
                    <div className={`mt-2 overflow-y-auto rounded-2xl border border-[#DCE9FF] bg-white p-2 shadow-[0_18px_40px_rgba(11,42,111,0.22)] ${item.children!.length > 5 ? "max-h-[280px]" : ""}`}>
                      {item.children!.map((child) => {
                        const childActive = isPathActive(child.href);
                        return (
                          <Link
                            key={`${child.label}-${child.href}`}
                            href={child.href}
                            role="menuitem"
                            className={`flex flex-col rounded-xl px-3.5 py-2.5 transition-colors duration-200 ${
                              childActive
                                ? "bg-[#E6EFFF] font-semibold text-[#1D6BFF]"
                                : "text-[#0B2A6F] hover:bg-[#F2F7FF] hover:text-[#1D6BFF]"
                            }`}
                          >
                            <span className="text-[14.5px] font-semibold">
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="mt-0.5 text-[12px] text-slate-500">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3 lg:ml-0 lg:gap-5">
            <Link
              href={siteInfo.ctaButton.href}
              className="h-[52px] hidden sm:sm:inline-flex items-center gap-2.5 rounded-full bg-[#1D6BFF] px-7 text-[16px] font-semibold text-white shadow-[0_10px_30px_rgba(29,107,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0F58E6]"
            >
              {siteInfo.ctaButton.label}
              <ArrowRight className="hidden h-4 w-4 sm:block" />
            </Link>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-[#06153A]/60 backdrop-blur-[2px] transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={siteInfo.ariaLabels.mobileNav}
          className={`absolute left-0 top-0 flex h-full w-[310px] max-w-[85%] flex-col bg-[#0B2A6F] shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5">
            <Logo siteName={siteInfo.siteName} src={siteInfo.logo.light} />
            <button
              type="button"
              onClick={closeMenu}
              aria-label={siteInfo.ariaLabels.closeMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            {nav.map((item, i) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const itemKey = `${item.label}-${i}`;
              const isExpanded = expandedMobileKey === itemKey;
              const parentActive = isParentActive(item);
              const hasActiveChild = Boolean(getActiveChild(item));

              if (!hasChildren) {
                const active = isPathActive(item.href);
                return (
                  <Link
                    key={itemKey}
                    href={item.href}
                    onClick={closeMenu}
                    style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
                    className={`mb-1 flex items-center justify-between rounded-xl px-4 py-3.5 text-[18px] font-medium transition-all duration-300 ${
                      open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                    } ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-white/85 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={itemKey}
                  style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
                  className={`mb-1 rounded-xl transition-all duration-300 ${
                    open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                  } ${isExpanded || parentActive || hasActiveChild ? "bg-white/10" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu(itemKey)}
                    aria-expanded={isExpanded}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-[18px] font-medium transition-colors ${
                      parentActive || hasActiveChild || isExpanded
                        ? "text-white"
                        : "text-white/85 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-[#5B9BFF]" : "opacity-75"
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className={`space-y-1 overflow-y-auto px-3 pb-3 pt-1 ${item.children!.length > 5 ? "max-h-[240px]" : ""}`}>
                        {item.children!.map((child) => {
                          const childActive = isPathActive(child.href);
                          return (
                            <Link
                              key={`${child.label}-${child.href}`}
                              href={child.href}
                              onClick={closeMenu}
                              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[15.5px] font-medium transition-colors ${
                                childActive
                                  ? "bg-[#1D6BFF] text-white"
                                  : "text-white/80 hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              <span>{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-5">
            <Link
              href={siteInfo.ctaButton.href}
              onClick={closeMenu}
              className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-white text-[16px] font-semibold text-[#0B2A6F]"
            >
              {siteInfo.ctaButton.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}