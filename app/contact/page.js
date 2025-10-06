import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";

export default function Contact() {
  return (
    <>
      <Nav />
      <main className="container py-12 space-y-8">
        <Reveal><h1 className="text-2xl md:text-3xl font-semibold">Contact</h1></Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-prose text-gray-700">
            Minimal contact form to satisfy routing + semantics.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <form className="max-w-md space-y-3">
            <input className="w-full rounded-xl border px-4 py-2" placeholder="Name" />
            <input className="w-full rounded-xl border px-4 py-2" placeholder="Email" />
            <textarea className="w-full rounded-xl border px-4 py-2" rows={4} placeholder="Message" />
            <button className="rounded-xl border px-4 py-2 text-sm font-medium transition hover:translate-y-[-1px] hover:shadow">
              Send
            </button>
          </form>
        </Reveal>
      </main>
    </>
  );
}
