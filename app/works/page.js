import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Button from "@/components/atoms/Button";

export default function Page() {
  return (
    <>
      <Nav />
      <section className="container py-12 space-y-8">
        <Reveal>
          <h1 className="text-2xl md:text-3xl font-semibold">Weekly To-Do</h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-prose text-gray-700">
            Clean, student-level page using scroll-in reveal animations.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Button as="a" href="/tasks">Open Tasks</Button>
        </Reveal>
      </section>
    </>
  );
}
