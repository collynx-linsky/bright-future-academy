import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";

export default function NotFound() {
  usePageTitle("404");

  return (
    <PageTransition>
      <div className="page">
        <div className="container">
          <div className="card">
            <h2>404 — Page not found</h2>
            <p className="muted">That page doesn’t exist. Back to safety 👇</p>
            <Link className="btn" to="/">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}