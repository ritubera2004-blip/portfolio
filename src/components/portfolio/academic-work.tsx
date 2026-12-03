"use client";

import { motion } from "framer-motion";
import { FileText, ExternalLink, GraduationCap } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "./reveal";
import { ACADEMIC_WORK } from "@/lib/portfolio-data";
import { asset } from "@/lib/asset";

export function AcademicWork() {
  return (
    <section id="academic" className="relative bg-[#f7f2e8] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <SectionHeading
          index="03"
          eyebrow="Academic Work & Research"
          title={
            <>
              Real MBA coursework,
              <br />
              <span className="text-gold-gradient italic">
                submitted at LPU.
              </span>
            </>
          }
          description="Selected academic submissions from the MBA program at Lovely Professional University — spanning finance, human resources, operations and quantitative research. Each is available to read in full."
        />

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2"
          stagger={0.1}
        >
          {ACADEMIC_WORK.map((work) => (
            <StaggerItem key={work.code}>
              <motion.a
                href={asset(work.file)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group flex h-full flex-col rounded-2xl border border-[#1c1b19]/10 bg-white/70 p-6 backdrop-blur-sm transition-colors hover:border-[#c2a36b]/50 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1c1b19] to-[#100f0d] text-[#d8c194]">
                    <FileText className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-[#c2a36b]/40 px-3 py-1 font-mono text-[11px] tracking-wider text-[#a07f4a]">
                    {work.code}
                  </span>
                </div>

                <p className="mt-5 eyebrow text-[#a07f4a]">{work.subject}</p>
                <h3 className="mt-2 font-display text-xl leading-snug text-[#1c1b19]">
                  {work.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5a5346]">
                  {work.context}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-[#1c1b19]/8 pt-5 text-sm font-medium text-[#1c1b19]">
                  <GraduationCap className="h-4 w-4 text-[#a07f4a]" />
                  Submitted · MBA, LPU
                  <span className="ml-auto flex items-center gap-1 text-[#a07f4a]">
                    View Report
                    <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-[11px] text-[#5a5346]/70">
            These reports were prepared as group academic submissions for the
            MBA program. Shown for portfolio reference.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
