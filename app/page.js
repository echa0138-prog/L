import Nav from "@/components/Nav";
import ParallaxHero from "@/components/ParallaxHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/atoms/Button";

export default function Page() {
  return (
    <>
      <Nav />
      <ParallaxHero />
      <main className="container py-12 space-y-10">
        <Reveal>
          <p className="max-w-prose text-gray-700">
            A simple student planner for weekly goals, classes, and tasks — quick and clear.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex gap-3">
            <Button as="a" href="/works">Open Works</Button>
            <Button as="a" href="/tasks">Open Tasks</Button>
            <Button as="a" href="/contact">Contact</Button>
          </div>
        </Reveal>
      </main>
    </>
  );
}
