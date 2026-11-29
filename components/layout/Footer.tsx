import Link from "next/link";
import { TbMail, TbMapPin, TbPhone } from "react-icons/tb";
import { Logo } from "@/components/layout/SiteHeader";
import SocialIcon from "@/components/layout/SocialIcon";
import LogoLoop from "@/components/ui/effects/LogoLoop";
import { contactNav, primaryNav, socialLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/site";

const services = ["Web Development", "Mobile Development", "UI/UX Design", "API Integration", "Database Design"];

const marqueeWords = ["Available for work", "React", "AI Engineering", "Node.js", "Cloud Native", "Let's build"];

const year = process.env.NEXT_PUBLIC_BUILD_YEAR;

const columnTitle = "font-mono text-[0.7rem] uppercase tracking-[0.22em] text-fg-subtle";
const footerLink = "text-sm text-fg-muted transition-colors duration-300 hover:text-emerald-300";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t hairline bg-ink-950">
      <div className="border-b hairline py-5">
        <LogoLoop speed={34}>
          {marqueeWords.map((word) => (
            <span
              key={word}
              className="flex items-center gap-6 px-6 font-display text-sm font-medium uppercase tracking-[0.24em] text-fg-subtle"
            >
              {word}
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/60" aria-hidden="true" />
            </span>
          ))}
        </LogoLoop>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="space-y-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-fg-muted">
              Passionate full-stack developer crafting exceptional digital experiences with modern technologies and
              creative solutions.
            </p>
            <ul className="flex gap-2.5">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${social.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-fg-muted transition-[color,border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:text-emerald-300 hover:shadow-[0_8px_20px_rgba(16,185,129,0.15)]"
                  >
                    <SocialIcon name={social.name} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-pages" className="space-y-4">
            <h2 id="footer-pages" className={columnTitle}>
              Pages
            </h2>
            <ul className="space-y-2.5">
              {[...primaryNav, contactNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h2 className={columnTitle}>Services</h2>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service} className="text-sm text-fg-muted">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className={columnTitle}>Contact</h2>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={`${footerLink} inline-flex items-center gap-2.5`}>
                  <TbMail className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className={`${footerLink} inline-flex items-center gap-2.5`}>
                  <TbPhone className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-fg-muted">
                <TbMapPin className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                {siteConfig.location}
              </li>
            </ul>
          </div>
        </div>

        <p
          className="pointer-events-none mt-16 select-none whitespace-nowrap text-center font-display text-[11vw] font-bold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] xl:text-[9.5rem]"
          aria-hidden="true"
        >
          AMAN PRAKASH
        </p>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t hairline pt-8 text-xs text-fg-subtle sm:flex-row">
          <p>
            Designed &amp; Developed by <span className="text-fg-muted">{siteConfig.name}</span>
          </p>
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
