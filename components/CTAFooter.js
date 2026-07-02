export default function CTAFooter() {
  return (
    <section id="contact" className="relative bg-charcoal pt-24 md:pt-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-display italic text-2xl md:text-4xl text-stone max-w-3xl leading-snug mb-16">
          It blends tradition, tourism, technology, and taste into one
          proudly Nepali experience.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-end border-t border-stoneDim/20 pt-14 pb-16">
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-stone mb-4">
              Let&apos;s build this together.
            </h2>
            <p className="text-stoneDim max-w-sm leading-relaxed">
              For distribution, investment, or agency partnerships, reach out
              and we&apos;ll walk you through the full proposal.
            </p>
          </div>
          <div className="flex md:justify-end">
            <a
              href="mailto:hello@sipnepal.com"
              className="inline-flex items-center gap-3 bg-copper text-charcoal font-body font-medium px-6 py-3 rounded-full hover:bg-stone transition-colors focus-ring"
            >
              hello@sipnepal.com
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-stoneDim/10 py-8">
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-stoneDim/70">
            © {new Date().getFullYear()} Sip Nepal · Concept &amp; project proposal
          </p>
          <p className="font-mono text-[11px] text-stoneDim/70">
            Please enjoy responsibly · 21+
          </p>
        </div>
      </div>
    </section>
  );
}
