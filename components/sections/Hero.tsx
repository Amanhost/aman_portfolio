"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Aurora from "@/components/ui/effects/Aurora";
import CountUp from "@/components/ui/effects/CountUp";
import DotGrid from "@/components/ui/effects/DotGrid";
import Magnet from "@/components/ui/effects/Magnet";
import RotatingText from "@/components/ui/effects/RotatingText";
import ShinyText from "@/components/ui/effects/ShinyText";
import SplitText from "@/components/ui/effects/SplitText";
import StarBorder from "@/components/ui/effects/StarBorder";
import TiltedCard from "@/components/ui/effects/TiltedCard";
import { siteConfig } from "@/lib/site";

const roles = [
  "AI Software Engineer",
  "Frontend Engineer",
  "React Specialist",
  "Cloud-Native Builder",
];

const quickStats = [
  { value: 4, suffix: "+", label: "Years Exp." },
  { value: 25, suffix: "+", label: "Projects" },
  { value: 18, suffix: "+", label: "Clients" },
];

export default function Hero() {
  return (
    <section
      id="navbar_hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen pt-20 overflow-hidden gradient-bg"
    >
      {/* Animated background layers */}
      <Aurora />
      <DotGrid gap={34} proximity={140} />

      {/* Floating orbs */}
      <div className="orb orb-emerald w-96 h-96 -top-48 -right-48 animate-float" aria-hidden="true" />
      <div
        className="orb orb-teal w-72 h-72 bottom-20 -left-36 animate-float [animation-delay:3s]"
        aria-hidden="true"
      />
      <div
        className="orb orb-emerald w-48 h-48 top-1/3 right-1/4 animate-float [animation-delay:1.5s]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <ShinyText>Available for opportunities</ShinyText>
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight font-montserrat"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <SplitText text="Hi, I'm " by="chars" stagger={0.035} />
              <span className="gradient-text glow-text">
                <SplitText text="Aman Prakash" by="chars" stagger={0.035} delay={0.25} />{" "}
                <span role="img" aria-label="wave">
                  👋🏻
                </span>
              </span>
              <br />
              <span className="text-emerald-400">
                <RotatingText texts={roles} />
              </span>
            </motion.h1>

            <motion.p
              className="text-lg text-neutral-300 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              AI Software Engineer with 4+ years of experience designing, building, and deploying
              intelligent systems, cloud-native platforms, and AI-powered applications.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Magnet>
                <Button href="#contact_connect" variant="primary">
                  Get in Touch
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>
              </Magnet>

              <Magnet>
                <StarBorder>
                  <a
                    href="#featured_projects"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-emerald-400 hover:text-white transition-colors duration-300"
                  >
                    View Projects
                  </a>
                </StarBorder>
              </Magnet>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              className="flex gap-8 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              {quickStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold gradient-text">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <TiltedCard className="rounded-full" max={14}>
              <div className="aspect-square rounded-full bg-linear-to-br from-emerald-500/20 to-teal-500/10 animate-pulse" />
              <Image
                src={siteConfig.profileImage}
                alt="Aman Prakash Frontend Developer from India"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1152px) 528px, (min-width: 1024px) 45vw, calc(100vw - 2rem)"
                className="object-cover rounded-full border-2 border-emerald-500/20"
              />
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full border border-emerald-500/10 animate-glow" aria-hidden="true" />
            </TiltedCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 flex justify-center"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a
          href="#tech_stack"
          className="text-neutral-400 hover:text-emerald-400 transition-colors"
          aria-label="Scroll down to Technical Expertise"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
