"use client";

import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import SectionHeader from "@/components/ui/SectionHeader";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" labelledBy="testimonials-heading">
      <SectionHeader
        id="testimonials-heading"
        accent="Feedback"
        title="Client Testimonials"
        subtitle="What clients say about working with me"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.figure
            key={testimonial.name}
            className="p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            {/* Quote icon */}
            <FaQuoteLeft
              className="text-emerald-500/20 text-3xl mb-4 group-hover:text-emerald-500/40 transition-colors"
              aria-hidden="true"
            />

            {/* Feedback */}
            <blockquote className="text-neutral-300 leading-relaxed mb-6 text-sm">
              <p>{testimonial.feedback}</p>
            </blockquote>

            {/* Bottom: avatar + info + rating */}
            <figcaption className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full bg-linear-to-br from-emerald-500/20 to-teal-500/10 border border-white/[0.06] flex items-center justify-center text-emerald-400 font-bold text-sm"
                  aria-hidden="true"
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm font-montserrat">
                    {testimonial.name}
                  </h3>
                  <p className="text-neutral-500 text-xs">{testimonial.role}</p>
                </div>
              </div>

              <div
                className="flex gap-0.5 text-amber-400/80"
                role="img"
                aria-label={`Rated ${testimonial.rating} out of 5`}
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <FaStar key={i} size={12} aria-hidden="true" />
                ))}
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </SectionWrapper>
  );
}
