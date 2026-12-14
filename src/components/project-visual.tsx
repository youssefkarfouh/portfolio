import type { Project } from "@/data";

const base = process.env.NEXT_PUBLIC_PREVIEW ? "screens/" : "/screens/";

// Browser-style frame around a project screenshot, or an empty placeholder frame until one is supplied.
export function ProjectVisual({ project, alt }: { project: Project; alt: string }) {
  const host = project.url ? new URL(project.url).host : "internal platform";
  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-night ring-1 ring-black/5">
      <div className="relative flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-white/40">{host}</span>
      </div>
      <div className="relative aspect-[16/9] sm:aspect-[16/8.5]">
        {project.screen ? (
          // eslint-disable-next-line @next/next/no-img-element -- pre-optimised WebP with srcset
          <img
            src={`${base}${project.screen}-1600.webp`}
            srcSet={`${base}${project.screen}-960.webp 960w, ${base}${project.screen}-1600.webp 1600w`}
            sizes="(min-width: 1024px) 760px, 100vw"
            alt={alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-left-top"
          />
        ) : (
          <div aria-hidden className="absolute inset-0 grid place-items-center">
            <div aria-hidden className="grain absolute inset-0 -z-10 opacity-[0.08] mix-blend-overlay" />
            <svg viewBox="0 0 24 24" className="size-8 text-white/15" fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="1.6" />
              <path d="m4 18 5.5-5 4 3.5L17 13l3 3" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
