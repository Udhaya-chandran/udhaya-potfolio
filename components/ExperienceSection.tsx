"use client";

import { Briefcase, MapPin, Calendar, Building2, ExternalLink } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-white border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional & Freelance Journey"
          description="3 years of experience building enterprise, government, EV, and freelance mobile & web applications."
        />

        <div className="mt-12 relative">
          {/* Vertical timeline line on sm+ */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-6 top-3 bottom-3 w-px bg-slate-200"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={0.06 * idx} className="relative sm:pl-16">
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:flex absolute left-0 top-6 h-12 w-12 items-center justify-center rounded-2xl border ${
                    exp.isCurrent
                      ? "border-blue-200 bg-blue-50 text-blue-600"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  <Briefcase className="h-5 w-5" />
                </div>

                <article className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs transition-colors hover:border-slate-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                          {exp.company}
                        </h3>
                        {exp.isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 border border-blue-200/70">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                            Current
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-base font-medium text-slate-700">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 sm:gap-1 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{exp.period}</span>
                      </span>
                      {exp.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>{exp.location}</span>
                        </span>
                      ) : null}
                      {exp.industry ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>{exp.industry}</span>
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                    {exp.description}
                  </p>

                  {exp.bullets && exp.bullets.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0"
                          />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {exp.technologies && exp.technologies.length > 0 ? (
                    <div className="mt-5 pt-5 border-t border-slate-100">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {exp.links && exp.links.length > 0 ? (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                        Live Links
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200/80 bg-blue-50/60 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
