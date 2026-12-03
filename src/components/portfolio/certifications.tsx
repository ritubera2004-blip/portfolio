"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldCheck, Maximize2, X } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "./reveal";
import { CERTIFICATIONS, CERTIFICATE_PHOTOS } from "@/lib/portfolio-data";
import { asset } from "@/lib/asset";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

type ActiveCert = { title: string; issuer: string; image: string; pdf?: string };

export function Certifications() {
  const [active, setActive] = useState<ActiveCert | null>(null);

  return (
    <section
      id="certifications"
      className="relative bg-[#f7f2e8] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <SectionHeading
          index="06"
          eyebrow="Certifications"
          title={
            <>
              Verified, continuous
              <br />
              <span className="text-gold-gradient italic">
                professional learning.
              </span>
            </>
          }
          description="Verified certificates from Ernst & Young (EY) and LinkedIn Learning — spanning entrepreneurship, design thinking, applied AI, media literacy and quantitative analytics. Click any certificate to view it full-screen."
        />

        {/* LinkedIn certificate cards (verified links) */}
        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <StaggerItem key={cert.url}>
              <motion.a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group flex h-full flex-col rounded-2xl border border-[#1c1b19]/10 bg-white/70 p-7 backdrop-blur-sm transition-colors hover:border-[#c2a36b]/50"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1c1b19] to-[#100f0d] text-[#d8c194]">
                    <Award className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-[#c2a36b]/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#a07f4a]">
                    {cert.label}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl leading-tight text-[#1c1b19]">
                  {cert.title}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#a07f4a]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {cert.issuer}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#5a5346]">
                  {cert.description}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-[#1c1b19]/8 pt-5 text-sm font-medium text-[#1c1b19]">
                  View Certificate
                  <ExternalLink className="h-4 w-4 text-[#a07f4a] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Certificate photo gallery (lightbox) */}
        {CERTIFICATE_PHOTOS.length > 0 && (
          <div className="mt-16">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#a07f4a]/40" />
                <h3 className="font-serif text-xl text-[#1c1b19]">
                  Certificate Gallery
                </h3>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#a07f4a]">
                  Click to enlarge
                </span>
              </div>
            </Reveal>

            <StaggerGroup
              className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.1}
            >
              {CERTIFICATE_PHOTOS.map((photo) => (
                <StaggerItem key={photo.image}>
                  <motion.button
                    type="button"
                    onClick={() => setActive(photo)}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-[#c2a36b]/25 bg-[#100f0d] text-left"
                  >
                    {/* Certificate image */}
                    <img
                      src={asset(photo.image)}
                      alt={`${photo.title} — ${photo.issuer} certificate`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Hover overlay */}
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#100f0d]/85 via-transparent to-[#100f0d]/20 p-5 opacity-90">
                      <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-[#c2a36b]/50 bg-[#100f0d]/60 text-[#d8c194] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="eyebrow text-[#d8c194]/80">
                          {photo.issuer}
                        </span>
                        <p className="mt-1 font-serif text-base leading-tight text-[#f7f2e8]">
                          {photo.title}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        )}

        {CERTIFICATE_PHOTOS.length === 0 && (
          <Reveal delay={0.15}>
            <div className="mt-12 rounded-2xl border border-dashed border-[#c2a36b]/30 bg-white/40 p-8 text-center backdrop-blur-sm">
              <Award className="mx-auto h-8 w-8 text-[#c2a36b]/50" />
              <p className="mt-3 font-serif text-lg text-[#1c1b19]">
                Certificate photo gallery — ready for your certificates
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5a5346]">
                Once certificate photos are added, they appear here as
                clickable tiles that open full-screen. Verified LinkedIn
                Learning certificates above are viewable now.
              </p>
            </div>
          </Reveal>
        )}
      </div>

      {/* Lightbox */}
      <Dialog
        open={!!active}
        onOpenChange={(o) => {
          if (!o) setActive(null);
        }}
      >
        <DialogContent
          className="max-w-4xl border-[#c2a36b]/30 bg-[#100f0d]/95 p-3 sm:p-4"
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">
            {active ? `${active.title} — ${active.issuer}` : "Certificate"}
          </DialogTitle>
          {active && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#f7f2e8]/20 bg-[#100f0d]/70 text-[#f7f2e8] backdrop-blur-sm transition-colors hover:border-[#c2a36b] hover:text-[#d8c194]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={asset(active.image)}
                alt={`${active.title} — ${active.issuer} certificate`}
                className="max-h-[80vh] w-full rounded-lg object-contain"
              />
              <div className="mt-3 flex items-end justify-between gap-4 px-2 pb-1">
                <div>
                  <span className="eyebrow text-[#d8c194]/80">
                    {active.issuer}
                  </span>
                  <p className="mt-1 font-serif text-lg text-[#f7f2e8]">
                    {active.title}
                  </p>
                </div>
                {active.pdf && (
                  <a
                    href={asset(active.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#c2a36b]/50 px-4 py-2 text-xs font-medium text-[#d8c194] transition-colors hover:bg-[#c2a36b] hover:text-[#100f0d]"
                  >
                    View PDF
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
