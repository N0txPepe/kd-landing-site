"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const LINKS = [
  { href: "#problem", label: "痛點" },
  { href: "#method", label: "方法" },
  { href: "#tools", label: "工具" },
  { href: "#book", label: "預約" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "glass-panel border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-5 lg:h-[4.75rem] lg:px-8">
        <Link href="#top" className="flex min-h-12 items-center gap-3" aria-label="KD 首頁">
          <Image src="/assets/hk/logo.jpg" alt="" width={40} height={40} className="rounded-sm bg-white" />
          <span>
            <span className="font-display text-lg font-semibold tracking-wide">KD</span>
            <span className="block text-[11px] tracking-widest text-muted">THE HILLS · 香港</span>
          </span>
        </Link>

        <button
          type="button"
          className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "關閉選單" : "開啟選單"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-5 bg-ink transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-ink transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>

        <nav
          id="site-nav"
          className={`${
            open
              ? "absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-white/10 bg-surface px-5 py-3 lg:static lg:flex"
              : "hidden lg:flex"
          } lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
          aria-label="主要導覽"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-12 items-center text-sm font-medium text-muted transition hover:text-ink"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#book"
            className="flex min-h-12 items-center justify-center rounded-xl bg-gold px-5 text-sm font-semibold text-bg lg:min-h-10"
            onClick={() => setOpen(false)}
          >
            預約一對一諮詢
          </Link>
        </nav>
      </div>
      {!reduce && scrolled && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      )}
    </header>
  );
}