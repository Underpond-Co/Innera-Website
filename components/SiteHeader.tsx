"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const links = [
  { href: "/#funkcije", label: "Funkcije", anchor: true },
  { href: "/#kako-radi", label: "Kako radi", anchor: true },
  { href: "/politika-privatnosti", label: "Privatnost", anchor: false },
  { href: "/uslovi-koriscenja", label: "Uslovi", anchor: false },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-sky-start/40">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="sky-gradient rounded-full p-1 shadow-soft">
            <Image src="/logo-cloud.svg" alt="INNERA logo" width={34} height={34} />
          </span>
          <span className="text-xl font-black tracking-wide">INNERA</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) =>
            l.anchor ? (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted hover:text-brand transition-colors"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted hover:text-brand transition-colors"
              >
                {l.label}
              </Link>
            )
          )}
          <a
            href="/#preuzmi"
            className="bg-brand hover:bg-brand-deep text-white text-sm font-bold px-5 py-2.5 rounded-2xl transition-colors"
          >
            Preuzmi aplikaciju
          </a>
        </nav>

        <button
          className="md:hidden p-2 text-ink"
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

      {open && (
        <nav className="md:hidden border-t border-sky-start/40 bg-white px-6 py-4 flex flex-col gap-4">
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
            className="bg-brand text-white text-sm font-bold px-5 py-2.5 rounded-2xl text-center"
            onClick={() => setOpen(false)}
          >
            Preuzmi aplikaciju
          </a>
        </nav>
      )}
    </header>
  );
}
