"use client";

import { useEffect, useRef, useState } from "react";

type Labels = { home: string; experience: string; projects: string; contact: string };

const items: { id: keyof Labels | "top"; key: keyof Labels; d: string }[] = [
  { id: "top", key: "home", d: "M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" },
  { id: "experience", key: "experience", d: "M5 7h14M5 12h14M5 17h14" },
  { id: "projects", key: "projects", d: "M7 6h10v12H7zM4 8v8M20 8v8" },
  { id: "contact", key: "contact", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" },
];

// Floating pill navigation with scroll-spy and a name label under each icon on hover/focus.
export function PillNav({
  labels,
  switchTo,
}: {
  labels: Labels;
  switchTo: { label: string; href: string; lang: string };
}) {
  const [active, setActive] = useState("top");
  const lock = useRef(0); // while a nav click scrolls the page, ignore the scroll-spy

  useEffect(() => {
    let frame = 0;
    const spy = () => {
      frame = 0;
      if (performance.now() < lock.current) return;
      // Active = the last nav section whose top has passed 40% of the viewport; the page bottom always means contact.
      const line = innerHeight * 0.4;
      let current = "top";
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) current = i.id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(spy);
    };
    const onScrollEnd = () => {
      lock.current = 0;
      spy();
    };
    spy();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("scrollend", onScrollEnd);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("scrollend", onScrollEnd);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll in JS instead of following the #hash, so it works the same in every host (including the preview).
  const go = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(id);
    lock.current = e.timeStamp + (smooth ? 1500 : 0);
    if (id === "top") scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    else el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="Main"
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-neutral-800/70 p-1 shadow-lg shadow-black/20 backdrop-blur-md"
    >
      <ul className="flex items-center gap-0.5">
        {items.map((i) => {
          const on = active === i.id;
          return (
            <li key={i.id} className="relative">
              <a
                href={`#${i.id}`}
                onClick={(e) => go(e, i.id)}
                aria-label={labels[i.key]}
                aria-current={on ? "true" : undefined}
                className={`peer grid size-9 place-items-center rounded-full transition duration-300 ${
                  on ? "bg-paper text-ink" : "text-neutral-300 hover:text-white"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={i.d} />
                </svg>
              </a>
              <span
                aria-hidden
                className="pointer-events-none absolute top-full left-1/2 mt-2.5 -translate-x-1/2 -translate-y-1 rounded-full bg-neutral-800/90 px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-neutral-100 opacity-0 shadow-lg backdrop-blur-md transition duration-200 peer-hover:translate-y-0 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100"
              >
                {labels[i.key]}
              </span>
            </li>
          );
        })}
        <li className="ms-1 border-s border-white/15 ps-1">
          <a
            href={switchTo.href}
            hrefLang={switchTo.lang}
            aria-label={switchTo.lang === "fr" ? "Version française" : "English version"}
            className="flex h-9 items-center gap-1.5 rounded-full px-3 font-mono text-[12px] text-neutral-500 transition hover:bg-white/10"
          >
            {["EN", "FR"].map((code) => (
              <span key={code} className={code.toLowerCase() === switchTo.lang ? "hover:text-white" : "text-neutral-100"}>
                {code}
              </span>
            ))}
          </a>
        </li>
      </ul>
    </nav>
  );
}
