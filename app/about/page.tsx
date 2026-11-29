import Image from "next/image";
import Link from "next/link";
import { TbArrowUpRight, TbBulb, TbHeartHandshake, TbPuzzle } from "react-icons/tb";
import ContactCTA from "@/components/sections/ContactCTA";
import GitHubSection from "@/components/sections/GitHubSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WritingSection from "@/components/sections/WritingSection";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences, yearsOfExperience } from "@/data/experience";
import { coreStack } from "@/data/skills";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { ids } from "@/lib/structured-data";
import { getTechIcon } from "@/lib/tech-icons";

const description = `The story of Aman Prakash: an AI Software Engineer from India with ${yearsOfExperience()}+ years building React, cloud-native and AI-powered products.`;

export const metadata = buildMetadata({ title: "About", description, path: "/about", type: "profile" });

const crumbs = [homeCrumb, { name: "About", href: "/about" }];

const principles = [
  {
    title: "Passion for Problem Solving",
    text: "I thrive on tackling complex challenges and transforming them into elegant solutions that make a real impact.",
    Icon: TbPuzzle,
  },
  {
    title: "Continuous Learning",
    text: "Technology evolves rapidly, and I'm committed to staying at the forefront of innovation through continuous learning and experimentation.",
    Icon: TbBulb,
  },
  {
    title: "User-Centric Approach",
    text: "I believe in creating solutions that not only solve problems but also provide exceptional user experiences.",
    Icon: TbHeartHandshake,
  },
];

const [uvation, synoriq, softpro] = experiences;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "AboutPage",
          path: "/about",
          name: `About | ${siteConfig.name}`,
          description,
          crumbs,
          extra: { mainEntity: { "@id": ids.person } },
        })}
      />

      <PageHero
        art="about"
        crumbs={crumbs}
        eyebrow="About me"
        title={
          <>
            My journey <span className="gradient-text">in tech</span>
          </>
        }
        description="Building innovative digital solutions with passion and precision."
      />

      <section aria-labelledby="story-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <figure>
              <div className="conic-frame rounded-3xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-800">
                  <Image
                    src={siteConfig.profileImage}
                    alt="Aman Prakash"
                    fill
                    sizes="(min-width: 1024px) 352px, (min-width: 640px) 60vw, 90vw"
                    className="object-cover object-top grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0"
                  />
                </div>
              </div>
              <figcaption className="mt-4 flex items-center justify-between font-mono text-xs text-fg-subtle">
                <span>{siteConfig.name}</span>
                <span>{siteConfig.location}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">The story</p>
              <h2
                id="story-heading"
                className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-4xl"
              >
                With years of experience in software development, I&apos;ve had the privilege of working on diverse
                projects that shaped my expertise in creating innovative digital solutions.
              </h2>
            </Reveal>

            <div className="mt-10 space-y-6 text-lg leading-relaxed text-fg-muted text-pretty">
              <Reveal delay={0.05}>
                <p>
                  I&apos;m an AI Software Engineer with {yearsOfExperience()}+ years of experience designing, building,
                  and deploying intelligent systems, cloud-native platforms, and AI-powered applications.
                </p>
              </Reveal>
              {softpro && synoriq && uvation && (
                <Reveal delay={0.1}>
                  <p>
                    It started in {softpro.location} at <span className="text-white">{softpro.company}</span>, where I
                    built responsive web applications using React and Vue.js. At{" "}
                    <span className="text-white">{synoriq.company}</span> in {synoriq.location} I took complete
                    ownership of multiple React projects and developed 3 NBFC and 1 Banking software. Today, at{" "}
                    <span className="text-white">{uvation.company}</span>, I&apos;m leading the USP project with full
                    ownership of the Uvation Service Platform.
                  </p>
                </Reveal>
              )}
            </div>

            <Reveal delay={0.1}>
              <blockquote className="relative mt-12 border-l-2 border-emerald-400/60 pl-6 font-display text-2xl leading-snug text-white text-balance">
                <p>
                  Passionate full-stack developer crafting exceptional digital experiences with modern technologies and
                  creative solutions.
                </p>
              </blockquote>
            </Reveal>

            <Stagger className="mt-16 grid gap-4 sm:grid-cols-3">
              {principles.map(({ title, text, Icon }, index) => (
                <StaggerItem key={title} className="h-full">
                  <div className="group h-full rounded-2xl surface p-6 transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-emerald-400/25">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-fg-subtle">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section aria-labelledby="path-heading" className="border-y hairline bg-ink-950/40 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="path-heading"
            index="02"
            eyebrow="Career path"
            title="From intern to platform owner"
            action={{ label: "Detailed experience", href: "/experience" }}
          />
          <Stagger as="ol" className="relative grid gap-10 md:grid-cols-3 md:gap-6">
            <span
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-linear-to-r from-emerald-400/10 via-emerald-400/60 to-cyan-400/80 md:block"
              aria-hidden="true"
            />
            {[...experiences].reverse().map((job) => (
              <StaggerItem as="li" key={job.slug} className="relative pl-6 md:pl-0 md:pt-10">
                <span
                  className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 border-emerald-400 bg-ink-900 md:top-0"
                  aria-hidden="true"
                />
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-300/80">{job.time}</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">{job.role}</h3>
                <p className="mt-1 text-sm text-fg-muted">
                  {job.company} · {job.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-fg-subtle">{job.highlight}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="stack-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <SectionHeading
          id="stack-heading"
          index="03"
          eyebrow="Skill highlights"
          title="The stack I reach for"
          action={{ label: "All skills", href: "/skills" }}
        />
        <Stagger as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7" stagger={0.04}>
          {coreStack.map(({ name, icon }) => {
            const Icon = getTechIcon(icon);
            return (
              <StaggerItem as="li" key={name}>
                <div className="group flex flex-col items-center gap-3 rounded-2xl surface px-3 py-6 text-center transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-emerald-400/30">
                  <Icon
                    className="h-8 w-8 text-fg-muted transition-[color,transform] duration-500 group-hover:scale-110 group-hover:text-emerald-300"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-fg">{name}</span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <GitHubSection index="04" />
      <TestimonialsSection index="05" />
      <WritingSection index="06" />

      <section aria-label="Next steps" className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-4 rounded-3xl border hairline p-6 sm:flex-row sm:items-center">
          <p className="text-fg-muted">Want the details? Browse the case studies or grab the résumé.</p>
          <div className="flex gap-3">
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-white">
              Projects <TbArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/resume" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-white">
              Résumé <TbArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <ContactCTA />
    </>
  );
}
