import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden bg-charcoal">
      {/* background photo */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Himalayan mountain range at sunset near Mustang, Nepal"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* dark gradient so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/20" />
      <div className="absolute inset-0 bg-charcoal/20" />

      {/* faint contour accent line */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-40 opacity-60"
      >
        <path className="contour-line" d="M0,120 C220,60 380,160 620,100 C860,40 1040,150 1260,90 C1360,65 1400,80 1440,75" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pb-20 md:pb-28 pt-40 w-full">
        <p className="font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-copper mb-6">
          Project Proposal · A Modern Nepali Beverage Brand
        </p>
        <h1 className="font-display font-medium text-5xl sm:text-6xl md:text-8xl leading-[0.95] text-stone max-w-4xl drop-shadow-lg">
          What if we bottled the taste of Nepal?
        </h1>
        <p className="mt-8 max-w-xl text-stoneDim text-lg leading-relaxed">
          Chyang from mountain hearths. Marpha carried down from apple orchards
          in Mustang. A brand that turns village-made traditions into a
          premium, tech-forward experience — without losing the story.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <a
            href="#products"
            className="inline-flex items-center gap-3 bg-copper text-charcoal font-body font-medium px-6 py-3 rounded-full hover:bg-stone transition-colors focus-ring"
          >
            Explore the Collection
            <span aria-hidden="true">→</span>
          </a>
          <div className="flex gap-10 font-mono text-xs uppercase tracking-widest text-stoneDim">
            <div>
              <div className="text-stone text-xl font-display">$300M+</div>
              Nepal alcohol market, 2023
            </div>
            <div>
              <div className="text-stone text-xl font-display">14% CAGR</div>
              projected growth, 2024–28
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
