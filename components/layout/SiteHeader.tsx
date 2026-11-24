"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

const linkClass =
  "text-neutral-300 hover:text-white transition-colors duration-300 text-sm font-medium";
const mobileLinkClass =
  "block px-3 py-2 text-neutral-300 hover:text-white rounded-lg hover:bg-white/5 transition-all";

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((open) => !open);

  return (
    <motion.header
      className={cn(
        "fixed w-full top-0 z-50 transition-all duration-500",
        scrolled ? "glass-strong shadow-lg shadow-black/20" : "bg-transparent",
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div className="flex items-center" whileHover={{ scale: 1.02 }}>
            <Link
              href="/"
              className="text-2xl font-bold text-white font-montserrat"
              aria-label="Aman Prakash — home"
            >
              AMAN<span className="gradient-text">.PRAKASH</span>
            </Link>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-8" aria-label="Primary">
            {navLinks.map((link) =>
              link.to ? (
                <Link key={link.label} href={link.to} className={linkClass}>
                  {link.label}
                </Link>
              ) : link.isActive ? (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="px-5 py-2 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                </motion.a>
              ) : (
                <a key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ),
            )}
          </nav>

          <button
            type="button"
            className="lg:hidden text-neutral-400 hover:text-white"
            onClick={toggleMenu}
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="lg:hidden glass-strong"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
          >
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navLinks.map((link) =>
                link.to ? (
                  <Link key={link.label} href={link.to} className={mobileLinkClass}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href} className={mobileLinkClass}>
                    {link.label}
                  </a>
                ),
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
