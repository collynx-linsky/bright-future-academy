import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-title">Bright Future Academy</div>
          <p className="muted">
            A demo school website built with React for professional portfolio
            showcase.
          </p>
        </div>

        <div>
          <div className="footer-title">Quick Links</div>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/admissions">Admissions</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
            <a className="link" href="https://YOUR-LIVE-LINK.vercel.app" target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          </div>
        </div>

        <div>
          <div className="footer-title">Contact</div>
          <p className="muted">
            Mwenge, Dar es Salaam <br />
            +255 700 000 000 <br />
            info@brightfuture.ac.tz
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="muted">© {year} Bright Future Academy.</span>
        <span className="muted">
          Built by COLLYNX LINSKY • React + Vite
        </span>
      </div>
    </footer>
  );
}