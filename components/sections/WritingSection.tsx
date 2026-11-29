import { TbArrowUpRight } from "react-icons/tb";
import NewsletterForm from "@/components/sections/NewsletterForm";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { blogPosts } from "@/data/blog";

export default function WritingSection({ index }: { index?: string }) {
  return (
    <section aria-labelledby="writing-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        id="writing-heading"
        index={index}
        eyebrow="Writing"
        title="Blog & insights"
        description="Sharing knowledge and experiences from my development journey."
      />

      <Stagger as="ul" className="grid gap-px overflow-hidden rounded-3xl border hairline bg-white/[0.06] md:grid-cols-3">
        {blogPosts.map((post, i) => (
          <StaggerItem as="li" key={post.title}>
            <article className="group relative flex h-full flex-col bg-ink-850 p-7 transition-colors duration-500 hover:bg-ink-800">
              <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.18em]">
                <span className="text-emerald-300">{post.tag}</span>
                <span className="text-fg-subtle">{post.readTime}</span>
              </div>
              <span className="mt-8 font-display text-5xl font-semibold text-white/[0.06]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white text-balance">
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 after:content-[''] group-hover:text-emerald-200"
                >
                  {post.title}
                </a>
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{post.description}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300" aria-hidden="true">
                Read more
                <TbArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </article>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-8 grid items-center gap-6 rounded-3xl surface p-7 sm:p-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Subscribe to my newsletter</h3>
          <p id="newsletter-description" className="mt-2 text-sm text-fg-muted">
            Get the latest insights and development tips directly in your inbox.
          </p>
        </div>
        <NewsletterForm />
      </Reveal>
    </section>
  );
}
