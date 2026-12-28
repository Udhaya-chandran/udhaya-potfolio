import { Mail, Globe } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:border-slate-300 transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.ucbyte}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="UCByte Portfolio"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:border-slate-300 transition-colors"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            &copy; 2026 {PERSONAL_INFO.name} All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}

