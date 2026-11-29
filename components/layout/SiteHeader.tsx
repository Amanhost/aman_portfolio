"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { TbArrowUpRight } from "react-icons/tb";
import SocialIcon from "@/components/layout/SocialIcon";
import { contactNav, primaryNav, socialLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${siteConfig.name}, home`}>
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-emerald-400 via-teal-500 to-cyan-500 font-display text-sm font-bold text-ink-950 shadow-[0_0_24px_-6px_rgba(16,185,129,0.8)]">
        AP
        <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </span>
      <span className="hidden font-display text-[0.95rem] font-semibold tracking-tight text-white sm:block">
        Aman Prakash
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const toggle = toggleRef.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={cn("fixed inset-x-0 top-0", open ? "z-[70]" : "z-50")}>
      <div
        className={cn(
          "absolute inset-0 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-white/[0.06] bg-ink-950/75 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo onClick={close} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 backdrop-blur-md">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-emerald-400/30"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                      active ? "text-white" : "text-fg-muted hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={contactNav.href}
            aria-current={isActive(pathname, contactNav.href) ? "page" : undefined}
            className="group hidden items-center gap-1.5 rounded-full bg-linear-to-r from-emerald-400 to-teal-400 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-[0_8px_28px_-10px_rgba(16,185,129,0.9)] transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-10px_rgba(34,211,238,0.9)] sm:inline-flex"
          >
            Let&apos;s talk
            <TbArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <span
              className={cn(
                "absolute h-px w-5 bg-current transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-[4px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-5 bg-current transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-[4px]",
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-ink-950/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="absolute inset-0 bg-grid mask-fade-y opacity-40" aria-hidden="true" />
            <nav aria-label="Mobile" className="relative flex min-h-full flex-col px-6 pb-10 pt-8">
              <ul className="space-y-1">
                {[...primaryNav, contactNav].map((item, index) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.08 + index * 0.05, ease: EASE }}
                    >
                      <Link
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-baseline gap-4 border-b border-white/[0.06] py-4 font-display text-3xl font-semibold tracking-tight transition-colors",
                          active ? "text-white" : "text-fg-muted hover:text-white",
                        )}
                      >
                        <span className="font-mono text-xs text-emerald-400/80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                        {active && <span className="ml-auto h-2 w-2 self-center rounded-full bg-emerald-400" aria-hidden="true" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                className="mt-auto pt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.5 }}
              >
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-fg-muted hover:text-white">
                  {siteConfig.email}
                </a>
                <ul className="mt-5 flex gap-3">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${siteConfig.name} on ${social.name}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-emerald-400/50 hover:text-white"
                      >
                        <SocialIcon name={social.name} className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
