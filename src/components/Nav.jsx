const LINKS = [
  { n: "01", label: "Work", href: "#work" },
  { n: "02", label: "About", href: "#about" },
  { n: "03", label: "Skills", href: "#skills" },
  { n: "04", label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="nav__mark">
        Darshan<span>.</span>RB
      </a>

      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((link) => (
          <a key={link.n} href={link.href}>
            <b>{link.n}</b>
            {link.label}
          </a>
        ))}
      </nav>

      <span className="nav__status">Open to work</span>

      <a className="nav__toggle" href="#contact">Menu</a>
    </header>
  );
}
