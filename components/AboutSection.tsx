"use client";

import { CheckCircle2 } from "lucide-react";
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="About Me"
              title="Practical mobile engineering focused on real-world reliability."
            />

            <Reveal delay={0.08} className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>{PERSONAL_INFO.summary}</p>
              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">Career Objective: </span>
                {PERSONAL_INFO.objective}
              </p>
            </Reveal>
          </div>

          {/* 6 Core Highlights */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={0.04 * idx}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 text-blue-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

