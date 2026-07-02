export default function ContourDivider({ label, altitude, flip = false }) {
  return (
    <div className="relative w-full overflow-hidden h-24 md:h-32">
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`w-full h-full ${flip ? "scale-y-[-1]" : ""}`}
      >
        <path
          className="contour-line-dim"
          d="M0,90 C160,40 320,120 480,80 C640,40 800,110 960,70 C1120,30 1280,100 1440,60"
        />
        <path
          className="contour-line"
          d="M0,110 C160,70 320,130 480,95 C640,55 800,125 960,90 C1120,50 1280,115 1440,85"
        />
        <path
          className="contour-line-dim"
          d="M0,60 C160,20 320,90 480,50 C640,10 800,80 960,40 C1120,0 1280,70 1440,35"
        />
      </svg>
      {label && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-copper" />
          <span className="font-mono text-[10px] tracking-widest uppercase text-stoneDim">
            {label}
          </span>
          {altitude && (
            <span className="font-mono text-[10px] text-copper">{altitude}</span>
          )}
        </div>
      )}
    </div>
  );
}
