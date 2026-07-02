import Image from "next/image";

const products = [
  {
    name: "Chyang",
    tag: "Rice Beer",
    note: "The everyday hearth brew, bottled without losing its rough-edged character.",
    accent: "bg-clay",
    image: "/images/chyang.jpg",
  },
  {
    name: "Marpha",
    tag: "Apple Brandy",
    note: "Distilled from Mustang apple orchards. Sharp, warming, unmistakably local.",
    accent: "bg-copper",
    image: "/images/marpha.jpg",
  },
  {
    name: "Himalayan Liquors",
    tag: "Rhododendron & Wild Berry",
    note: "Foraged flavors from high-altitude slopes, made into small-batch spirits.",
    accent: "bg-pine",
    image: "/images/himalayan-liquors.jpg",
  },
  {
    name: "Himalayan Wine",
    tag: "Mountain Fruit Wine",
    note: "A lighter, exportable expression of the same orchards and altitude.",
    accent: "bg-slate",
    image: "/images/himalayan-wine.jpg",
  },
  {
    name: "Non-Alcoholic",
    tag: "Apple Cider & Herbal Tea",
    note: "The same origin story, for every table — no proof required.",
    accent: "bg-stoneDim",
    image: "/images/non-alcoholic.jpg",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-charcoal2 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-copper mb-4">
          The Collection
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-stone max-w-2xl mb-16">
          Five ways to taste the mountains.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.name}
              className="bg-charcoal rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className="relative w-full h-56">
                <Image
                  src={p.image}
                  alt={`${p.name} — ${p.tag}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              </div>
              <div className="p-8">
                <span className={`inline-block w-8 h-1.5 rounded-full ${p.accent} mb-5`} />
                <h3 className="font-display text-2xl text-stone mb-1">{p.name}</h3>
                <p className="font-mono text-[11px] uppercase tracking-widest text-copper mb-4">
                  {p.tag}
                </p>
                <p className="text-stoneDim text-sm leading-relaxed">{p.note}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-stoneDim text-xs max-w-xl">
          Please enjoy responsibly. Alcoholic products for purchase by
          customers of legal drinking age in Nepal (21+) only.
        </p>
      </div>
    </section>
  );
}
