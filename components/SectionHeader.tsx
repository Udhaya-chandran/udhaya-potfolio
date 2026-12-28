import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-blue-600">
        {eyebrow}
      </p>
      <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

