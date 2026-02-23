import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header className="nav-wrap">
      <div className="container nav">
        <Link to="/" className="brand" aria-label="Bright Future Academy Home" onClick={close}>
          <span className="brand-badge">BFA</span>
          <div className="brand-text">
            <div className="brand-name">Bright Future Academy</div>
            <div className="brand-tag">Excellence • Character • Innovation</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-links desktop" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/academics">Academics</NavLink>
          <NavLink to="/admissions">Admissions</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact" className="nav-cta">Contact</NavLink>
        </nav>

        {/* Mobile button */}
        <button
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger-line" />
          <span className="burger-line" />
          <span className="burger-line" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div className="mobile-overlay" onClick={close} role="presentation">
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-title">Menu</div>

            <div className="mobile-links">
              <NavLink to="/" end onClick={close}>Home</NavLink>
              <NavLink to="/about" onClick={close}>About</NavLink>
              <NavLink to="/academics" onClick={close}>Academics</NavLink>
              <NavLink to="/admissions" onClick={close}>Admissions</NavLink>
              <NavLink to="/gallery" onClick={close}>Gallery</NavLink>
              <NavLink to="/contact" onClick={close} className="nav-cta">Contact</NavLink>
            </div>

            <div className="mobile-mini">
              <div className="muted small">Mwenge, Dar es Salaam</div>
              <div className="muted small">+255 700 000 000</div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}