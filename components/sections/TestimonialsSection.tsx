import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection({ index }: { index?: string }) {
  return (
    <section aria-labelledby="testimonials-heading" className="border-t hairline bg-ink-950/40 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="testimonials-heading"
          index={index}
          eyebrow="Feedback"
          title="Client testimonials"
          description="What clients say about working with me."
        />

        <Stagger className="grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.name} className="h-full">
              <figure className="group flex h-full flex-col rounded-3xl surface p-7 transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-emerald-400/25">
                <FaQuoteLeft
                  className="h-7 w-7 text-emerald-400/25 transition-colors duration-500 group-hover:text-emerald-400/50"
                  aria-hidden="true"
                />
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-fg text-pretty">
                  <p>{testimonial.feedback}</p>
                </blockquote>
                <figcaption className="mt-7 flex items-center justify-between gap-4 border-t hairline pt-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-emerald-500/25 to-cyan-500/10 font-display text-sm font-semibold text-emerald-200"
                      aria-hidden="true"
                    >
                      {testimonial.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-display text-sm font-semibold text-white">{testimonial.name}</span>
                      <span className="block text-xs text-fg-subtle">{testimonial.role}</span>
                    </span>
                  </div>
                  <span className="flex gap-0.5 text-amber-300/80" role="img" aria-label={`Rated ${testimonial.rating} out of 5`}>
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <FaStar key={i} className="h-3 w-3" aria-hidden="true" />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
