"use client";

import { useState } from "react";
import { themes, works, type ThemeId } from "@/lib/works";

const ROW = 100 / works.length;
const COL = 100 / themes.length;
const kindLabel = { makale: "Makale", proje: "Proje", bildiri: "Bildiri" };

const links = works.flatMap((w, wi) =>
  w.themes.map((t) => {
    const from = COL * (themes.findIndex((x) => x.id === t) + 0.5);
    const to = ROW * (wi + 0.5);
    return { theme: t, work: w.id, d: `M0 ${from}C55 ${from} 45 ${to} 100 ${to}` };
  }),
);

export function WorkMap() {
  const [pinned, setPinned] = useState<ThemeId | null>(null);
  const [hover, setHover] = useState<ThemeId | null>(null);
  const [work, setWork] = useState<string | null>(null);
  const theme = hover ?? pinned;

  const linkOn = (l: (typeof links)[number]) =>
    work ? l.work === work : theme ? l.theme === theme : null;
  const state = (on: boolean | null) => (on === null ? undefined : on ? "on" : "off");

  return (
    <div className="map">
      <ul className="map-themes">
        {themes.map((t) => {
          const on = work
            ? works.find((w) => w.id === work)!.themes.includes(t.id)
            : theme ? theme === t.id : null;
          return (
            <li key={t.id} data-state={state(on)}>
              <button
                type="button"
                aria-pressed={pinned === t.id}
                onClick={() => setPinned(pinned === t.id ? null : t.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(t.id)}
                onPointerLeave={() => setHover(null)}
              >
                <span className="map-label">{t.label}</span>
                <span className="map-text">{t.text}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <svg className="map-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {links.map((l) => (
          <path key={l.theme + l.work} d={l.d} data-state={state(linkOn(l))} />
        ))}
      </svg>
      <ul className="map-works">
        {works.map((w) => {
          const on = work ? w.id === work : theme ? w.themes.includes(theme) : null;
          return (
            <li key={w.id} data-state={state(on)}>
              <a
                href={`#${w.id}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setWork(w.id)}
                onPointerLeave={() => setWork(null)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setWork(w.id)}
                onBlur={() => setWork(null)}
              >
                <span>{w.short}</span>
                <small>{kindLabel[w.kind]}, {w.year}</small>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
