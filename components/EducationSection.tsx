"use client";

import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION_LIST } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 bg-slate-50/60 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Certificates"
          title="Academic Background & Credentials"
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Timeline Card */}
          <Reveal delay={0.04} className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Education
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {EDUCATION_LIST.map((edu, index) => (
                  <div
                    key={edu.degree}
                    className={
                      index !== EDUCATION_LIST.length - 1
                        ? "pb-5 border-b border-slate-100"
                        : ""
                    }
                  >
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {edu.institution}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{edu.location}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Certificates Card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs flex flex-col">
              <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Certificates
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4"
                  >
                    <h3 className="text-base font-semibold text-slate-900">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Issued by {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
