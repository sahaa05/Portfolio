export default function Nav() {
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-mark">AS</a>
        <nav className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
      </div>
      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(247, 245, 240, 0.85);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--line);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .nav-mark {
          font-family: var(--mono);
          font-size: 14px;
          letter-spacing: 0.08em;
          border: 1px solid var(--ink);
          padding: 4px 9px;
          border-radius: 4px;
        }
        .nav-links {
          display: flex;
          gap: 28px;
          font-family: var(--mono);
          font-size: 13px;
        }
        .nav-links a {
          color: var(--graphite);
          transition: color 0.2s ease;
        }
        .nav-links a:hover {
          color: var(--signal);
        }
        @media (max-width: 640px) {
          .nav-links { gap: 16px; font-size: 12px; }
        }
      `}</style>
    </header>
  )
}
