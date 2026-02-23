import SectionTitle from "../components/SectionTitle.jsx";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";

export default function About() {
  usePageTitle("About Us");

  return (
    <PageTransition>
      <div className="page">
        <div className="container">
          <SectionTitle
            kicker="About Us"
            title="A culture of excellence, discipline, and care"
            desc="Demo content for a portfolio — clean, modern, and easy to customize."
          />

          <div className="grid-2">
            <div className="card">
              <h3>Our Mission</h3>
              <p className="muted">
                To provide high-quality education that builds knowledge,
                character, and confidence—preparing students for exams and real
                life.
              </p>
            </div>

            <div className="card">
              <h3>Our Vision</h3>
              <p className="muted">
                To be a leading learning community known for strong results,
                innovation, and positive values.
              </p>
            </div>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <h3>Leadership</h3>
            <p className="muted">
              Our leadership team focuses on teacher development, student wellbeing,
              and consistent academic standards.
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}