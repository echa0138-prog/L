"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AnimatedLinkButton({ href, children, className = "" }) {
  return (
    <Link href={href} className="inline-block">
      <motion.span
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 border bg-black text-white hover:bg-gray-900 ${className}`}
      >
        {children}
      </motion.span>
    </Link>
  );
}
