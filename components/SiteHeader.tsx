"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "/#funkcije", label: "Funkcije", anchor: true },
  { href: "/#kako-radi", label: "Kako radi", anchor: true },
  { href: "/#za-strucnjake", label: "Za stručnjake", anchor: true },
  { href: "/#za-korisnike", label: "Za korisnike", anchor: true },
  { href: "/#privatnost", label: "Privatnost", anchor: true },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Skrol na dole odmah sakriva header (bez belog bljeska),
      // skrol na gore ga vraća; na samom vrhu je uvek vidljiv.
      if (y <= 8) setHidden(false);
      else if (y > lastY + 2) setHidden(true);
      else if (y < lastY - 2) setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Na vrhu je header providan pa se hero pozadina (sa glow krugovima)
  // vidi kroz njega; posle skrola postaje čisto beo.
  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,translate] duration-300 ease-out ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${
        solid
          ? "bg-white border-b border-[rgba(62,143,194,0.2)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="relative mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span
            className={`inline-flex items-center justify-center rounded-full transition-colors duration-300 ${
              solid ? "bg-transparent" : "bg-white"
            } size-10 p-1`}
          >
            <Image
              src="/logo-mark.png"
              alt="INNERA logo"
              width={410}
              height={520}
              className="h-8 w-auto"
            />
          </span>
          <span
            className={`text-xl font-black tracking-wide transition-colors duration-300 ${
              solid ? "text-navy" : "text-white"
            }`}
          >
            INNERA
          </span>
        </Link>

        {/* centrirani linkovi */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {links.map((l) =>
            l.anchor ? (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  solid ? "text-muted hover:text-navy" : "text-white/75 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  solid ? "text-muted hover:text-navy" : "text-white/75 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center">
          <a
            href="/#preuzmi"
            className={`hidden md:inline-block text-sm font-bold px-5 py-2.5 rounded-2xl transition-colors duration-300 ${
              solid
                ? "bg-navy hover:bg-navy-2 text-white"
                : "bg-white hover:bg-white/90 text-navy"
            }`}
          >
            Preuzmi aplikaciju
          </a>

          <button
            className={`md:hidden p-2 transition-colors duration-300 ${
              solid ? "text-ink" : "text-white"
            }`}
            aria-label="Otvori meni"
            onClick={() => setOpen(!open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[rgba(62,143,194,0.2)] bg-white px-6 py-4 flex flex-col gap-4">
          {links.map((l) =>
            l.anchor ? (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            )
          )}
          <a
            href="/#preuzmi"
            className="bg-navy text-white text-sm font-bold px-5 py-2.5 rounded-2xl text-center"
            onClick={() => setOpen(false)}
          >
            Preuzmi aplikaciju
          </a>
        </nav>
      )}
    </header>
  );
}
