"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Explore Careers", href: "/careers" },
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${scrolled ? "border-white/10 bg-[#080D1B]/90 backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="AI Career Navigator home">
          <span className="grid size-10 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-sm font-bold text-cyan-300">AI</span>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">Career Navigator</span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-cyan-300">{item.label}</Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-300">Login</Link>
          <Link href="/register" className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300/15">Get Started</Link>
        </div>
        <button type="button" className="grid size-10 place-items-center rounded-lg border border-white/10 text-slate-200 lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-[#080D1B] px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/5">{item.label}</Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link href="/login" className="rounded-lg border border-white/10 px-4 py-3 text-center text-sm">Login</Link>
              <Link href="/register" className="rounded-lg bg-cyan-300 px-4 py-3 text-center text-sm font-semibold text-slate-950">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
