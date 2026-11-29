import { FaWhatsapp } from "react-icons/fa";
import { TbClockHour4, TbMail, TbMapPin, TbPhone } from "react-icons/tb";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import SocialIcon from "@/components/layout/SocialIcon";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { socialLinks } from "@/data/navigation";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { ids } from "@/lib/structured-data";

const description =
  "Get in touch with Aman Prakash for software engineering roles, freelance projects or collaborations. Reach out by email, WhatsApp or the contact form.";

export const metadata = buildMetadata({ title: "Contact", description, path: "/contact" });

const crumbs = [homeCrumb, { name: "Contact", href: "/contact" }];

const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}`;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "ContactPage",
          path: "/contact",
          name: `Contact | ${siteConfig.name}`,
          description,
          crumbs,
          extra: { mainEntity: { "@id": ids.person } },
        })}
      />

      <PageHero
        art="contact"
        crumbs={crumbs}
        eyebrow="Get in touch"
        title={
          <>
            Let&apos;s <span className="gradient-text">connect</span>
          </>
        }
        description="Have a project in mind? Let's discuss how we can work together."
      />

      <section aria-label="Contact options" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="space-y-5">
            <Reveal>
              <p className="text-lg leading-relaxed text-fg-muted text-pretty">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your
                vision. Let&apos;s build something amazing together.
              </p>
            </Reveal>

            <Stagger className="space-y-3">
              <StaggerItem>
                <div className="group relative flex items-center gap-4 rounded-2xl surface p-5 transition-colors duration-300 hover:border-emerald-400/30">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <TbMail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-fg-subtle">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="block truncate font-medium text-white after:absolute after:inset-0 after:content-['']"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <CopyEmailButton email={siteConfig.email} />
                </div>
              </StaggerItem>

              <StaggerItem>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl surface p-5 transition-colors duration-300 hover:border-emerald-400/30"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-fg-subtle">WhatsApp</span>
                    <span className="block font-medium text-white">Chat with me directly</span>
                  </span>
                </a>
              </StaggerItem>

              <StaggerItem>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="group flex items-center gap-4 rounded-2xl surface p-5 transition-colors duration-300 hover:border-emerald-400/30"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <TbPhone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-fg-subtle">Phone</span>
                    <span className="block font-medium text-white">{siteConfig.phoneDisplay}</span>
                  </span>
                </a>
              </StaggerItem>

              <StaggerItem>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl surface p-5">
                    <TbMapPin className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                    <p className="mt-3 text-xs text-fg-subtle">Location</p>
                    <p className="font-medium text-white">{siteConfig.location}</p>
                  </div>
                  <div className="rounded-2xl surface p-5">
                    <TbClockHour4 className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                    <p className="mt-3 text-xs text-fg-subtle">Time zone</p>
                    <p className="font-medium text-white">IST (UTC+5:30)</p>
                  </div>
                </div>
              </StaggerItem>
            </Stagger>

            <Reveal delay={0.1}>
              <h2 className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-fg-subtle">Elsewhere</h2>
              <ul className="mt-3 flex gap-2.5">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteConfig.name} on ${social.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-fg-muted transition-[color,border-color,translate] duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:text-emerald-300"
                    >
                      <SocialIcon name={social.name} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
