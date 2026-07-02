export default function Nav() {
  const links = [
    { href: "#products", label: "Products" },
    { href: "#journey", label: "Origin" },
    { href: "#tech", label: "Tech" },
    { href: "#vision", label: "Vision" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-6">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight text-stone focus-ring">
          Sip Nepal
        </a>
        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-stoneDim">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-copper transition-colors focus-ring">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="font-mono text-xs uppercase tracking-widest border border-copper/60 text-copper px-4 py-2 rounded-full hover:bg-copper hover:text-charcoal transition-colors focus-ring"
        >
          Partner With Us
        </a>
      </nav>
    </header>
  );
}
