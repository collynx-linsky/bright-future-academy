import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import FloatingActions from "./FloatingActions.jsx";

export default function SiteLayout() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main className="main">
        <Outlet />
      </main>

      <FloatingActions />
      <Footer />
    </div>
  );
}