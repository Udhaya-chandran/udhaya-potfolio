"use client";

import {
  Smartphone,
  Layers,
  Server,
  Database,
  Code2,
  Wrench,
  Cpu,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  mobile: Smartphone,
  "state-architecture": Layers,
  integrations: Server,
  "backend-db": Database,
  "tools-practices": Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-white border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Technologies & Engineering Stack"
          description="Focused on Flutter mobile development, clean architecture, API & device integrations, and modern development workflows."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Cpu;
            return (
              <Reveal key={category.id} delay={0.04 * idx}>
                <div className="h-full rounded-3xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-slate-300">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-50/80 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
