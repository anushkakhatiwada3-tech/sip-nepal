export default function ProblemOpportunity() {
  return (
    <section className="bg-charcoal2 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-copper mb-4">
          Current Scenario
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-stone max-w-2xl mb-16">
          Rich tradition, stuck in the background.
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="border-l-2 border-clay/60 pl-6">
            <h3 className="font-display text-xl text-clay mb-4">The problem</h3>
            <ul className="space-y-3 text-stoneDim leading-relaxed">
              <li>Chyang and Marpha remain underrepresented in mainstream markets.</li>
              <li>Packaging is often inconsistent and doesn&apos;t travel well.</li>
              <li>Little modern appeal to reach younger or international drinkers.</li>
            </ul>
          </div>
          <div className="border-l-2 border-pine/70 pl-6">
            <h3 className="font-display text-xl text-copper mb-4">The opportunity</h3>
            <ul className="space-y-3 text-stoneDim leading-relaxed">
              <li>Rising tourism and domestic demand for premium Nepali brands.</li>
              <li>Almost no tech-driven, design-led competitor in this category.</li>
              <li>Growing interest in crafted, story-rich drinks worldwide.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
