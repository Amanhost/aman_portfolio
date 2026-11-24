"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { DiCss3, DiDatabase, DiHtml5, DiJavascript1 } from "react-icons/di";
import { FaJava, FaNode, FaReact, FaSalesforce } from "react-icons/fa";
import { SiJavascript, SiRedux, SiVeeam } from "react-icons/si";
import { TbBrandCarbon, TbBrandNextjs } from "react-icons/tb";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import SectionWrapper from "@/components/ui/SectionWrapper";
import LogoLoop from "@/components/ui/effects/LogoLoop";
import { skillCategories } from "@/data/skills";

const additionalTech: Array<{ Icon: IconType; label: string }> = [
  { Icon: DiJavascript1, label: "JavaScript" },
  { Icon: FaReact, label: "React" },
  { Icon: SiRedux, label: "Redux" },
  { Icon: SiVeeam, label: "Veeam" },
  { Icon: DiHtml5, label: "HTML5" },
  { Icon: DiCss3, label: "CSS3" },
  { Icon: FaNode, label: "Node.js" },
  { Icon: TbBrandNextjs, label: "Next.js" },
  { Icon: DiDatabase, label: "Databases" },
  { Icon: FaSalesforce, label: "Salesforce" },
  { Icon: TbBrandCarbon, label: "Carbon Design System" },
  { Icon: FaJava, label: "Java" },
  { Icon: SiJavascript, label: "JavaScript (ES6+)" },
];

export default function TechStack() {
  return (
    <SectionWrapper id="tech_stack" labelledBy="tech_stack-heading">
      {/* Decorative orbs */}
      <div className="orb orb-emerald w-64 h-64 -top-32 -right-32" aria-hidden="true" />

      <SectionHeader
        id="tech_stack-heading"
        accent="Skills"
        title="Technical Expertise"
        subtitle="Proficient in modern technologies and frameworks, constantly expanding my skillset to deliver cutting-edge solutions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <GlassCard key={category.title} delay={index * 0.1}>
            <h3 className="text-xl font-semibold text-white mb-5 font-montserrat">
              {category.title}
            </h3>
            <div className="space-y-4">
              {category.skills.map((skill, idx) => (
                <div key={skill.name} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-neutral-300">{skill.name}</span>
                    <span className="text-xs text-emerald-400 font-medium">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div
                    className="h-1.5 bg-white/5 rounded-full overflow-hidden"
                    role="progressbar"
                    aria-label={`${skill.name} proficiency`}
                    aria-valuenow={skill.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <motion.div
                      className="h-full rounded-full bg-linear-to-r from-emerald-500 to-teal-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.05, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>

      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-neutral-400 mb-8">Additional technologies I work with</p>
        <LogoLoop speed={38}>
          {additionalTech.map(({ Icon, label }) => (
            <span key={label} className="tech-icons" title={label}>
              <Icon aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </span>
          ))}
        </LogoLoop>
      </motion.div>
    </SectionWrapper>
  );
}
