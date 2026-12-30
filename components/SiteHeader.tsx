"use client";

import { useEffect, useRef, useState } from "react";
import { person } from "@/lib/site";

const links = [
  { id: "arastirma", label: "Araştırma" },
  { id: "yayinlar", label: "Yayınlar" },
  { id: "projeler", label: "Projeler" },
  { id: "bildiriler", label: "Bildiriler" },
  { id: "iletisim", label: "İletişim" },
];

/** Sayfayla birlikte kayan, bulunulan bölümü işaretleyen menü. */
export function SiteHeader() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      // Kısa kalan son bölüm ekranın üstüne ulaşamaz; sayfa sonunda onu seç.
      const atEnd = y > 8 && y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const passed = links.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.35,
      );
      setActive(atEnd ? links[links.length - 1].id : (passed.at(-1)?.id ?? null));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" data-scrolled={scrolled || open}>
      <div className="wrap site-header-row">
        <a className="site-name" href="#ust" onClick={() => setOpen(false)}>{person.name}</a>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="ana-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Kapat" : "Menü"}
        </button>
        <nav id="ana-menu" className="nav" data-open={open} aria-label="Ana menü">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
