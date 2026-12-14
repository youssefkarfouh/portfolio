import { Art } from "@/components/art";
import { CopyEmail } from "@/components/copy-email";
import { PillNav } from "@/components/pill-nav";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { BackToTop } from "@/components/back-to-top";
import { Words } from "@/components/words";
import { content, type Lang, type Project } from "@/data";

const companyBase = process.env.NEXT_PUBLIC_PREVIEW ? "companies/" : "/companies/";

const wrap = "mx-auto w-full max-w-5xl px-5 sm:px-8";
const eyebrow = "font-mono text-[11px] tracking-[0.2em] uppercase";
const pill =
  "inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition";

// Staggered delay for each word of the hero statement.
function splitWords(lines: string[]) {
  let i = 0;
  return lines.map((line) => line.split(" ").map((word) => ({ word, delay: 300 + i++ * 70 })));
}

export function Portfolio({ lang }: { lang: Lang }) {
  const { profile, principles, skills, projects, experience, education, ui } = content[lang];
  const heroWords = splitWords(profile.heroLines);

  return (
    <>
      <PillNav labels={ui.nav} switchTo={ui.switchTo} />
      <Reveal />
      <BackToTop label={ui.backToTop} />

      {/* ───────────── Hero (dark) ───────────── */}
      <header id="top" className="relative isolate overflow-hidden bg-night text-neutral-100">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="glow absolute -top-[30vh] left-1/2 h-[80vh] w-[min(1100px,140vw)] rounded-full bg-[radial-gradient(closest-side,rgba(201,185,138,.45),rgba(70,80,140,.18)_60%,transparent)] blur-2xl" />
          <div className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
        </div>

        <div className={`${wrap} pointer-events-none flex min-h-svh flex-col items-center justify-center pt-28 pb-20 text-center`}>
          <h1 className="fade [animation-delay:150ms]">
            <span className={`${eyebrow} block text-neutral-300`}>{profile.name}</span>
            <span className="mt-2 block text-sm text-neutral-400">
              {profile.role} · {profile.focus}
            </span>
          </h1>

          <p className="mt-12 max-w-4xl font-serif text-[1.8rem] leading-[1.15] min-[400px]:text-[2.1rem] tracking-tight text-balance sm:text-[3.3rem] md:text-[4rem]">
            {heroWords.map((line, li) => (
              <span key={li} className="block">
                {line.map(({ word, delay }) => (
                  <span
                    key={delay}
                    className="word me-[0.25em] last:me-0"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </p>


          <div className="fade pointer-events-auto mt-12 flex flex-wrap justify-center gap-3 [animation-delay:1.3s]">
            <a href="#projects" className={`${pill} bg-paper text-ink hover:bg-white`}>
              {ui.seeWork}
            </a>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className={`${pill} border border-white/15 text-neutral-200 hover:border-white/40`}
              >
                {ui.downloadCv}
              </a>
            )}
          </div>

        </div>
      </header>

      <main>
        {/* ───────────── How I work ───────────── */}
        <section id="philosophy" aria-labelledby="philosophy-title" className={`${wrap} pt-28 pb-24 sm:pt-36`}>
          <p id="philosophy-title" className={eyebrow} data-reveal>{ui.howIWork}</p>
          <Words
            as="p"
            text={profile.philosophy}
            className="mt-6 block max-w-4xl font-serif text-[1.65rem] leading-[1.2] tracking-tight text-balance sm:text-[2.65rem]"
          />
          <ul className="mt-16 grid gap-12 sm:mt-20 md:grid-cols-3 md:gap-10">
            {principles.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--d": i * 1.5 } as React.CSSProperties} className="border-t border-ink/15 pt-10">
                <Art kind={p.art} />
                <h3 className="mt-10 font-serif text-xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>


        {/* ───────────── Experience ───────────── */}
        <section id="experience" aria-labelledby="experience-title" className={`${wrap} py-24`}>
          <Words as="h2" id="experience-title" text={ui.experience} className="block font-serif text-[2rem] tracking-tight sm:text-[2.65rem]" />
          <ol className="mt-14">
            {experience.map((j, i) => (
              <li
                key={j.company}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="grid gap-1 border-b border-ink/10 py-6 first:border-t sm:grid-cols-[1fr_1.4fr_auto] sm:items-center sm:gap-8"
              >
                <p className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                  {j.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- tiny pre-optimised WebP, fixed size
                    <img
                      src={`${companyBase}${j.logo}`}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      className="size-8 shrink-0 rounded-lg ring-1 ring-ink/10"
                    />
                  ) : (
                    <span aria-hidden className="size-8 shrink-0 rounded-lg border border-dashed border-ink/20" />
                  )}
                  {j.company}
                </p>
                <div>
                  <p className="text-[15px]">{j.role}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/55">{j.summary}</p>
                </div>
                <p className="order-first font-mono text-xs text-ink/55 sm:order-none sm:text-end">{j.period}</p>
              </li>
            ))}
          </ol>

          <h3 data-reveal className={`${eyebrow} mt-20 text-ink/55`}>{ui.education}</h3>
          <ul className="mt-6">
            {education.map((e, i) => (
              <li
                key={e.degree}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="grid gap-1 border-b border-ink/10 py-5 first:border-t sm:grid-cols-[1fr_auto] sm:gap-8"
              >
                <div>
                  <p className="font-serif text-lg">{e.degree}</p>
                  <p className="text-sm text-ink/55">{e.school}</p>
                </div>
                <p className="order-first font-mono text-xs text-ink/55 sm:order-none">{e.period}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────────── Projects ───────────── */}
        <section id="projects" aria-labelledby="projects-title" className={`${wrap} py-24`}>
          <Words as="h2" id="projects-title" text={ui.projects} className="block font-serif text-[2rem] tracking-tight sm:text-[2.65rem]" />
          <p data-reveal className="mt-4 max-w-xl text-ink/60">
            {ui.projectsIntro}
          </p>
          <div className="mt-16 space-y-24">
            {projects.map((p) => (
              <FeaturedProject key={p.name} project={p} shotLabel={ui.screenshotOf} />
            ))}
          </div>

        </section>

        {/* ───────────── Toolbox ───────────── */}
        <section id="skills" aria-labelledby="skills-title" className={`${wrap} py-24`}>
          <Words as="h2" id="skills-title" text={ui.toolbox} className="block font-serif text-[2rem] tracking-tight sm:text-[2.65rem]" />
          <dl className="mt-14">
            {skills.map((g, i) => (
              <div key={g.group} data-reveal style={{ "--d": i } as React.CSSProperties} className="grid gap-3 border-b border-ink/10 py-6 first:border-t md:grid-cols-[220px_1fr] md:gap-8">
                <dt className={`${eyebrow} pt-1 text-ink/55`}>{g.group}</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                  {g.items.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      {/* ───────────── Contact + footer (dark) ───────────── */}
      <footer className="relative isolate mt-16 overflow-hidden bg-night text-neutral-100">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -bottom-[40%] left-1/2 h-[70%] w-[min(1000px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,185,138,.3),rgba(70,80,140,.12)_60%,transparent)] blur-2xl" />
          <div className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
        </div>

        <section id="contact" aria-labelledby="contact-title" className={`${wrap} py-28 text-center sm:py-36`}>
          <Words as="h2" id="contact-title" text={ui.contactTitle} className="block font-serif text-[2.65rem] tracking-tight sm:text-[4rem]" />
          {profile.available && (
            <p className={`${eyebrow} mt-8 text-neutral-400`}>{ui.openToWork}</p>
          )}
          <p data-reveal className="mx-auto mt-4 max-w-md leading-relaxed text-neutral-400">
            {ui.contactText}
          </p>
          <div data-reveal style={{ "--d": 1 } as React.CSSProperties} className="mt-10 flex flex-wrap justify-center gap-3">
            <CopyEmail email={profile.email} labels={[ui.copyEmail, ui.copied]} className={`${pill} min-w-44 bg-paper text-ink hover:bg-white`} />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border border-white/15 text-neutral-200 hover:border-white/40`}
            >
              {ui.linkedin}
            </a>
          </div>
        </section>

        <div className={`${wrap} grid grid-cols-2 gap-10 border-t border-white/10 py-14 text-sm sm:grid-cols-4`}>
          <FooterCol
            title={ui.index}
            links={[
              [ui.nav.home, "#top"],
              [ui.howIWork, "#philosophy"],
              [ui.nav.experience, "#experience"],
              [ui.nav.projects, "#projects"],
              [ui.nav.contact, "#contact"],
              [ui.switchTo.lang === "fr" ? "Version française" : "English version", ui.switchTo.href],
            ]}
          />
          <FooterCol
            title={ui.connect}
            links={[
              ["LinkedIn", profile.linkedin],
              ["GitHub", profile.github],
              ["Email", `mailto:${profile.email}`],
            ]}
          />
          <div className="col-span-2 flex flex-col justify-end gap-1 text-neutral-500 sm:items-end">
            <p>© 2026 {profile.name}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

function FeaturedProject({ project: p, shotLabel }: { project: Project; shotLabel: string }) {
  return (
    <article className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-8">
      {/* timeline rail */}
      <div data-reveal className="relative md:ps-5">
        <div className="md:sticky md:top-24">
          <span className="absolute top-[23px] -start-5 hidden size-2.5 rounded-full bg-ink md:block" />
          <ProjectLogo project={p} />
        </div>
        <span className="absolute top-[42px] bottom-0 start-[4.5px] hidden w-px bg-ink/15 md:block" />
      </div>

      <div>
        <div data-reveal>
          <ProjectVisual project={p} alt={`${shotLabel} ${p.name}`} />
        </div>
        <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <h3 className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl">
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
                {p.name} ↗
              </a>
            ) : (
              p.name
            )}
          </h3>
          <p dir="ltr" className="shrink-0 font-mono text-xs leading-6 text-ink/60 sm:pt-2 sm:text-end">{p.stack.join(", ")}</p>
        </div>
        <div data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <p className="mt-3 text-lg text-ink/70">{p.tagline}</p>
          <Highlights items={p.highlights} />
        </div>
      </div>
    </article>
  );
}

const logoBase = process.env.NEXT_PUBLIC_PREVIEW ? "logos/" : "/logos/";

// Platform logos are shown as one-colour marks: the file is used as a CSS mask and filled with the
// ink colour, so any logo (dark, white or coloured) looks the same.
// An empty dashed tile stands in until a logo is supplied.
function ProjectLogo({ project: p }: { project: Project }) {
  const tile = "relative h-14 w-40 rounded-xl";
  if (!p.logo) return <div className={`${tile} border border-dashed border-ink/20`} aria-hidden />;
  const src = logoBase + p.logo.src;
  return (
    <div role="img" aria-label={`${p.short ?? p.name} logo`} className={`${tile} border border-ink/15`}>
      <span className="logo-mark absolute inset-x-5 inset-y-3 bg-ink/80" style={{ maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }} />
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5 leading-relaxed text-ink/65">
      {items.map((h) => (
        <li key={h} className="flex gap-3">
          <span className="mt-[0.75em] h-px w-3 shrink-0 bg-ink/40" />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className={`${eyebrow} text-neutral-500`}>{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-neutral-300 transition hover:text-white"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

