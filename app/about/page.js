import Link from "next/link";
import AnimatedLinkButton from "../components/AnimatedLinkButton";

export default function About() {
  return (
    <section className="py-10 grid md:grid-cols-2 gap-8 items-start">
      <div>
        <h1 className="text-3xl font-serif">About</h1>
        <p className="mt-4 text-gray-700 leading-7">
          I am a design student focusing on editorial, motion, and experimental typography.
          This portfolio collects selected studio work and self-initiated projects.
        </p>

        <div className="mt-6 flex gap-3">
          <AnimatedLinkButton href="/works">See Works</AnimatedLinkButton>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-2xl px-5 py-2.5 border transition hover:bg-gray-50"
          >
            Contact
          </Link>
        </div>
      </div>

      <div className="aspect-[4/3] rounded-2xl bg-gray-100" aria-hidden />
    </section>
  );
}
