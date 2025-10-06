"use client";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <nav className="container flex items-center justify-between h-14">
        <Link href="/" className="font-semibold tracking-tight">Weekly To-Do</Link>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center gap-2 border px-3 py-1.5 rounded-lg transition hover:bg-gray-50"
        >
          ☰
        </button>

        <ul className="hidden md:flex items-center gap-6 text-sm">
          <li><Link className="hover:underline" href="/works">Works</Link></li>
          <li><Link className="hover:underline" href="/tasks">Tasks</Link></li>
          <li><Link className="hover:underline" href="/contact">Contact</Link></li>
        </ul>
      </nav>

      {open && (
        <div className="md:hidden border-t animate-fadeInUp">
          <ul className="container py-3 space-y-2">
            <li><Link href="/works" onClick={() => setOpen(false)} className="block py-1.5">Works</Link></li>
            <li><Link href="/tasks" onClick={() => setOpen(false)} className="block py-1.5">Tasks</Link></li>
            <li><Link href="/contact" onClick={() => setOpen(false)} className="block py-1.5">Contact</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}
