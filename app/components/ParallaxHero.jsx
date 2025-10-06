"use client";
import { useEffect, useState } from "react";

export default function ParallaxHero() {
  const [y, setY] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY * 0.3);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="relative h-[40vh] md:h-[56vh] overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-50"
      aria-label="Parallax banner"
    >
      <div
        className="absolute inset-0 [background-image:url('/farhadi.jpg.webp')] bg-cover bg-center opacity-30"
        style={{ transform: `translateY(${y * -0.2}px)` }}
      />
      <div className="container relative h-full flex items-center">
        <h1 className="text-3xl md:text-5xl font-semibold">Weekly To-Do</h1>
      </div>
    </section>
  );
}
