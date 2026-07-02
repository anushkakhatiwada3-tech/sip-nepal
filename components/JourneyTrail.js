import Image from "next/image";

const stops = [
  {
    place: "Mustang villages",
    altitude: "3,000–3,800m",
    note: "Chyang brewed over wood-fired hearths, the way it's been made for generations.",
    image: "/images/trail-mustang.jpg",
  },
  {
    place: "Marpha",
    altitude: "2,670m",
    note: "Apple orchards feed the brandy stills this valley is known for.",
    image: "/images/trail-marpha-orchard.jpg",
  },
  {
    place: "Kathmandu",
    altitude: "1,400m",
    note: "Where the bottling, branding and QR-coded storytelling comes together.",
    image: "/images/trail-kathmandu.jpg",
  },
  {
    place: "Your glass",
    altitude: "anywhere",
    note: "Scan the label, watch the origin video, taste where it came from.",
    image: "/images/trail-your-glass.jpg",
  },
];

export default function JourneyTrail() {
  return (
    <section id="journey" className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-copper mb-4">
          The Trail
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-stone max-w-2xl mb-6">
          From a 3,000m hearth to your table.
        </h2>
        <p className="text-stoneDim max-w-xl mb-16">
          Every bottle follows the same descent traders have made for centuries
          — we just made it visible.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        {/* connecting elevation line */}
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          className="hidden md:block absolute left-10 right-10 top-[38px] w-[calc(100%-5rem)] h-16"
        >
          <path className="contour-line" d="M0,20 C200,55 400,5 600,30 C800,55 1000,5 1200,25" />
        </svg>

        <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative">
          {stops.map((stop, i) => (
            <div key={stop.place} className="relative">
              <div className="hidden md:flex items-center gap-2 mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-copper" />
                <span className="font-mono text-[11px] text-stoneDim">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {stop.image && (
                <div className="relative w-full h-36 mb-5 rounded-xl overflow-hidden">
                  <Image
                    src={stop.image}
                    alt={stop.place}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              )}

              <h3 className="font-display text-xl text-stone mb-1">{stop.place}</h3>
              <p className="font-mono text-xs text-copper mb-3">{stop.altitude}</p>
              <p className="text-stoneDim text-sm leading-relaxed">{stop.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
