export default function ParallaxHero() {
  return (
    <section className="parallax h-[60vh] md:h-[70vh] relative">
      <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent" />
      <div className="relative container h-full flex items-end pb-14">
        <h1 className="text-3xl md:text-5xl font-bold">Asghar Farhadi — Selected Works</h1>
      </div>
    </section>
  );
}
