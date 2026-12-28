"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Smartphone,
  Layers,
  Database,
  Globe,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PERSONAL_INFO, SITE_CONFIG } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white"
    >
      {/* Subtle Google/Apple-style dot grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            <p className="mt-7 text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-blue-600">
              {PERSONAL_INFO.greeting}
            </p>

            <h1 className="mt-2.5 text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-slate-900 leading-[1.08]">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-3 text-xl sm:text-2xl lg:text-[1.65rem] font-medium tracking-tight text-slate-700 leading-snug">
              {PERSONAL_INFO.headline}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              {PERSONAL_INFO.supportingText}
            </p>

            {/* Location & Role Pill */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>{PERSONAL_INFO.role}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-600" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.ucbyte}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UCByte work portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <Globe className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>UCByte</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Engineering Architecture & Mobile Device Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6 shadow-sm">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  fullstack_architecture.ts
                </span>
              </div>

              {/* Clean Engineering Diagram */}
              <div className="mt-5 space-y-3.5">
                {/* Mobile UI Layer */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          Web &amp; Mobile UI
                        </p>
                        <p className="text-[11px] text-slate-500">
                          React · Next.js · Ionic Angular · Flutter
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-medium text-blue-700">
                      UI
                    </span>
                  </div>
                </div>

                {/* State & Architecture Layer */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                        <Layers className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          State & Clean Architecture
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Provider · Riverpod · MVVM · MVC
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-700">
                      Logic
                    </span>
                  </div>
                </div>

                {/* Services & APIs Layer */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      RESTful APIs
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      JSON · JWT · Maps
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                      <Database className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-slate-900">
                      Backend &amp; SQL
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Node.js · Express · MySQL
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Status Strip */}
              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-900 px-4 py-2.5 text-white">
                <span className="font-mono text-[11px] text-slate-300">
                  experience: 3 years
                </span>
                <span className="text-[11px] font-medium text-blue-300">
                  Full-Stack · Mobile
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

