import Link from "next/link";

export const EMAIL = "grantmwasserman@gmail.com";

export function Nav() {
  return (
    <nav className="nav wrap" aria-label="Main">
      <Link href="/" className="nav-home">Grant Wasserman</Link>
      <Link href="/#work">Work</Link>
      <Link href="/#projects">Projects</Link>
      <Link href="/blog">Writing</Link>
      <a href="/Resume_2026.pdf">Resume</a>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <a className="footer-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <p>
          <a href="https://www.linkedin.com/in/grant-wass/">LinkedIn</a>
          <a href="https://github.com/GrantWass">GitHub</a>
          <a href="https://www.instagram.com/gran_t12/">Instagram</a>
          <a href="https://www.strava.com/athletes/39084065">Strava</a>
        </p>
        <p className="credit">3D desk by dook (CC-BY), from Poly Pizza, with my own changes.</p>
      </div>
    </footer>
  );
}

// The frame every inner page shares.
export function Page({ title, intro, meta, children }) {
  return (
    <>
      <header className="band">
        <Nav />
        <div className="wrap page-head">
          <h1>{title}</h1>
          {intro && <p className="lead">{intro}</p>}
          {meta && <p className="meta">{meta}</p>}
        </div>
      </header>
      <main className="wrap page-body">{children}</main>
      <Footer />
    </>
  );
}
