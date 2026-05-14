const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <div className="wrap site-header__inner">
        <a className="site-header__brand" href="#home" aria-label="Gilded Frames home">
          <span className="site-header__brand-mark">GF</span>
          <span className="site-header__brand-name">Gilded Frames</span>
        </a>

        <nav className="site-header__nav" aria-label="Main menu">
          {navItems.map((item) => (
            <a className="site-header__nav-link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
