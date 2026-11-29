import Link from "next/link";
import { TbDownload, TbExternalLink, TbFileTypePdf, TbMail, TbMapPin } from "react-icons/tb";
import ContactCTA from "@/components/sections/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { currentRole, experiences, yearsOfExperience } from "@/data/experience";
import { coreStack } from "@/data/skills";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const description = "View and download the resume of Aman Prakash, Software Engineer.";

export const metadata = buildMetadata({ title: "Resume", description, path: "/resume", type: "profile" });

const crumbs = [homeCrumb, { name: "Resume", href: "/resume" }];

const pdf = siteConfig.resumePdf;
const downloadName = "Aman-Prakash-Resume.pdf";

export default function ResumePage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "WebPage",
          path: "/resume",
          name: `Resume | ${siteConfig.name}`,
          description,
          crumbs,
          extra: {
            mainEntity: { "@type": "DigitalDocument", name: "Aman Prakash Resume", encodingFormat: "application/pdf", url: pdf },
          },
        })}
      />

      <PageHero
        art="resume"
        crumbs={crumbs}
        eyebrow="Résumé"
        title={
          <>
            The <span className="gradient-text">one-page</span> version
          </>
        }
        description={`${currentRole.role} with ${yearsOfExperience()}+ years across ${experiences.length} companies. Read it here, open it full screen, or download a copy.`}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={pdf} download={downloadName}>
            <TbDownload className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </Button>
          <Button href={pdf} variant="secondary" target="_blank" rel="noopener noreferrer">
            <TbExternalLink className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            Open in new tab
          </Button>
        </div>
      </PageHero>

      <section aria-labelledby="resume-viewer-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 id="resume-viewer-heading" className="sr-only">
          Resume preview
        </h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_1fr]">
          <Reveal as="div" className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl surface p-6">
              <p className="font-display text-xl font-semibold text-white">{siteConfig.name}</p>
              <p className="mt-1 text-sm text-emerald-300">{currentRole.role}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-fg-muted">
                <li className="flex items-center gap-2.5">
                  <TbMapPin className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {siteConfig.location}
                </li>
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 break-all hover:text-white">
                    <TbMail className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl surface p-6">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-fg-subtle">Experience</h3>
              <ol className="mt-4 space-y-4">
                {experiences.map((job) => (
                  <li key={job.slug}>
                    <Link href={`/experience#${job.slug}`} className="group block">
                      <span className="block text-sm font-medium text-white group-hover:text-emerald-200">{job.role}</span>
                      <span className="block text-xs text-fg-subtle">
                        {job.company} · {job.time}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl surface p-6">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-fg-subtle">Core stack</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {coreStack.slice(0, 10).map((tech) => (
                  <li key={tech.name} className="rounded-md bg-white/[0.04] px-2 py-1 text-xs text-fg-muted">
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 shadow-[0_40px_120px_-50px_rgba(16,185,129,0.45)]">
            <div className="flex items-center justify-between gap-4 border-b hairline px-5 py-3">
              <span className="flex min-w-0 items-center gap-2 text-sm text-fg-muted">
                <TbFileTypePdf className="h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                <span className="truncate">{downloadName}</span>
              </span>
              <span className="flex gap-1">
                <a
                  href={pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open resume in a new tab"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-fg-muted hover:bg-white/5 hover:text-white"
                >
                  <TbExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={pdf}
                  download={downloadName}
                  aria-label="Download resume"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-fg-muted hover:bg-white/5 hover:text-white"
                >
                  <TbDownload className="h-4 w-4" aria-hidden="true" />
                </a>
              </span>
            </div>
            <object
              data={`${pdf}#view=FitH`}
              type="application/pdf"
              aria-label="Aman Prakash resume (PDF)"
              className="block h-[75vh] min-h-[32rem] w-full bg-white lg:h-[60rem]"
            >
              <div className="flex h-full flex-col items-center justify-center gap-5 bg-ink-850 px-6 py-16 text-center">
                <TbFileTypePdf className="h-12 w-12 text-emerald-300" aria-hidden="true" />
                <p className="max-w-sm text-fg-muted">
                  Your browser can&apos;t show PDFs inline. Open or download the résumé instead.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-medium text-white hover:border-emerald-400/50"
                  >
                    Open PDF
                  </a>
                  <a
                    href={pdf}
                    download={downloadName}
                    className="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-ink-950"
                  >
                    Download
                  </a>
                </div>
              </div>
            </object>
          </div>
        </div>
      </section>

      <ContactCTA
        title="Like what you read?"
        description="Let's talk about how I can help your team ship faster, smarter software."
      />
    </>
  );
}
