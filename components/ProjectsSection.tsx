"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ProjectModal } from "@/components/ProjectModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected Mobile & Full-Stack Work"
          description="Production applications and platforms built with Flutter, Dart, REST APIs, and modern backend technologies."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={0.06 * idx}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-200 hover:border-slate-300 hover:shadow-md">
                {/* Visual Device Preview */}
                <div className="relative border-b border-slate-100 bg-slate-50/80 px-5 py-4 transition-colors group-hover:bg-blue-50/30">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono font-semibold text-blue-600">
                      PROJECT {project.number}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {project.domain}
                    </span>
                  </div>
                  <div className="transition-transform duration-300 group-hover:-translate-y-1">
                    <ProjectPreview project={project} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Details & Live Links */}
                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-blue-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.links && project.links.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100/70 transition-colors"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">
                        {project.features.length} key capabilities
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

