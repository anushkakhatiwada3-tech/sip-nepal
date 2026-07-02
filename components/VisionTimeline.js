const phases = [
  {
    years: "Year 1–2",
    title: "Own the premium shelf",
    note: "Dominate Nepal's premium segment with tech-backed branding — AR, e-commerce — and partnerships with tourism agencies and hotels.",
  },
  {
    years: "Year 2–5",
    title: "Build the source",
    note: "A dedicated vineyard or brewery, with an on-site factory and homestays for visitors who want to see where it's made.",
  },
  {
    years: "Year 5–10",
    title: "Go beyond Nepal",
    note: "Bulk export and partnerships with international brands, carrying the same story to new markets.",
  },
];

export default function VisionTimeline() {
  return (
    <section id="vision" className="bg-charcoal2 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-copper mb-4">
          Long-Term Vision
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-stone max-w-2xl mb-16">
          Ten years, three phases.
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {phases.map((p, i) => (
            <div key={p.years} className="border-t border-stoneDim/20 pt-6">
              <span className="font-display text-copper/70 text-3xl leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-mono text-xs uppercase tracking-widest text-copper mt-4 mb-2">
                {p.years}
              </p>
              <h3 className="font-display text-xl text-stone mb-3">{p.title}</h3>
              <p className="text-stoneDim text-sm leading-relaxed">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
