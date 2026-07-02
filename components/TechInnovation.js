const features = [
  {
    title: "QR story labels",
    note: "Scan a bottle for its origin video, the village it came from, and the person who made it.",
  },
  {
    title: "AR label tours",
    note: "Point your phone at the label for a 3D walk through Marpha village or a Newari courtyard.",
  },
  {
    title: "Smart recommendations",
    note: "Buy Marpha, get suggested the Chyang and glassware people usually pair with it.",
  },
  {
    title: "Membership batches",
    note: "VIP members get access to limited, aged Marpha releases before anyone else.",
  },
];

export default function TechInnovation() {
  return (
    <section id="tech" className="bg-charcoal py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1fr_1.2fr] gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-copper mb-4">
            Tech &amp; Innovation
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-stone mb-6">
            The label is just the start.
          </h2>
          <p className="text-stoneDim leading-relaxed max-w-md">
            A brand website with full product catalog and ordering sits behind
            every bottle — plus a chatbot for questions, and an order
            management system built for both retail and wholesale.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
          {features.map((f) => (
            <div key={f.title} className="border-t border-stoneDim/20 pt-5">
              <h3 className="font-display text-lg text-stone mb-2">{f.title}</h3>
              <p className="text-stoneDim text-sm leading-relaxed">{f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
