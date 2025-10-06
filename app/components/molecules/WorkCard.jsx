import Image from "next/image";

export default function WorkCard({ item }) {
  return (
    <article className="rounded-2xl border overflow-hidden">
      <div className="relative aspect-video">
        <Image src={item.image} alt={item.title} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.year}</p>
        <p className="mt-2 text-sm max-prose">{item.desc}</p>
      </div>
    </article>
  );
}
