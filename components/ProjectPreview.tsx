import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";
import { DeviceMockup } from "@/components/DeviceMockup";

interface ProjectPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  if (project.image && project.imageType === "screenshot") {
    return (
      <div className="py-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 border-b border-slate-200">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="ml-2 truncate text-[10px] font-mono text-slate-500">
              {project.title}
            </span>
          </div>
          <div className="relative aspect-[16/10] w-full bg-slate-100">
            <Image
              src={project.image}
              alt={`${project.title} website preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.image && project.imageType === "logo" && project.secondaryImage) {
    return (
      <div className="flex items-center justify-center py-6">
        <div className="grid grid-cols-2 gap-3 w-full max-w-[340px]">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 p-4 shadow-xs">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28">
              <Image
                src={project.image}
                alt={`${project.title} customer app logo`}
                fill
                sizes="120px"
                className="object-contain"
              />
            </div>
            <span className="mt-2 text-[10px] font-medium text-slate-300">
              RoadBuddy
            </span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 p-4 shadow-xs">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28">
              <Image
                src={project.secondaryImage}
                alt={`${project.title} partner app logo`}
                fill
                sizes="120px"
                className="object-contain"
              />
            </div>
            <span className="mt-2 text-[10px] font-medium text-slate-300">
              RB Partner
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.image && project.imageType === "logo") {
    const isDarkLogo = project.id.startsWith("bnc");
    return (
      <div className="flex items-center justify-center py-6">
        <div
          className={`flex h-44 w-full max-w-[300px] items-center justify-center rounded-2xl border p-6 shadow-xs ${
            isDarkLogo
              ? "border-slate-800 bg-black"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="relative h-28 w-48">
            <Image
              src={project.image}
              alt={`${project.title} logo`}
              fill
              sizes="220px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    );
  }

  return <DeviceMockup variant={project.mockupVariant} compact={compact} />;
}
