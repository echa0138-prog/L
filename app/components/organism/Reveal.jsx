"use client";
import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, className="" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={
        (show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6") +
        " transition duration-700 ease-out " + className
      }
    >
      {children}
    </div>
  );
}
