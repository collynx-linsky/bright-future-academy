import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle.jsx";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";

export default function Home() {
  usePageTitle("Home");

  return (
    <PageTransition>
      <div>
        {/* HERO */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="pill">Admissions Open • 2026 Intake</div>

              <h1>Bright Future Academy — where students grow into leaders.</h1>

              <p className="muted">
                A modern learning environment focused on academic excellence,
                discipline, and real-world skills.
              </p>

              <div className="hero-actions">
                <Link className="btn" to="/admissions">
                  Apply Now
                </Link>
                <Link className="btn ghost" to="/about">
                  Learn More
                </Link>
              </div>

              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-num">20+</div>
                  <div className="stat-label">Qualified Teachers</div>
                </div>
                <div className="stat">
                  <div className="stat-num">98%</div>
                  <div className="stat-label">Exam Success Rate</div>
                </div>
                <div className="stat">
                  <div className="stat-num">15</div>
                  <div className="stat-label">Clubs & Activities</div>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-top">
                <div className="avatar" aria-hidden="true"></div>
                <div>
                  <div className="hero-card-title">Principal’s Message</div>
                  <div className="muted small">Dr. Amina Nyerere</div>
                </div>
              </div>

              <p className="hero-quote">
                “At Bright Future Academy, we shape character as much as we teach
                knowledge. We prepare students to succeed in exams and in life.”
              </p>

              <Link to="/about" className="link">
                Read more →
              </Link>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="section">
          <div className="container">
            <SectionTitle
              kicker="Why Bright Future?"
              title="A school built for modern learning"
              desc="Strong academics, structured discipline, and supportive mentorship."
            />

            <div className="grid-3">
              <div className="card">
                <div className="icon">📚</div>
                <h3>Strong Academics</h3>
                <p className="muted">
                  Competency-based teaching with continuous assessment and
                  feedback.
                </p>
              </div>

              <div className="card">
                <div className="icon">🧪</div>
                <h3>Science & ICT</h3>
                <p className="muted">
                  Practical labs, computer literacy, and creative
                  problem-solving.
                </p>
              </div>

              <div className="card">
                <div className="icon">🏅</div>
                <h3>Clubs & Sports</h3>
                <p className="muted">
                  Debate, arts, football, and leadership programs for
                  confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEES */}
        <section className="section alt">
          <div className="container">
            <SectionTitle
              kicker="Fees"
              title="Transparent fee structure"
              desc="Sample term fees (demo numbers for portfolio)."
            />

            <div className="table-card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Tuition / Term</th>
                    <th>Lunch & Activities</th>
                    <th>Total / Term</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Pre-Primary</td>
                    <td>TZS 450,000</td>
                    <td>TZS 150,000</td>
                    <td>
                      <b>TZS 600,000</b>
                    </td>
                  </tr>
                  <tr>
                    <td>Primary</td>
                    <td>TZS 550,000</td>
                    <td>TZS 180,000</td>
                    <td>
                      <b>TZS 730,000</b>
                    </td>
                  </tr>
                  <tr>
                    <td>Secondary</td>
                    <td>TZS 650,000</td>
                    <td>TZS 200,000</td>
                    <td>
                      <b>TZS 850,000</b>
                    </td>
                  </tr>
                </tbody>
              </table>

              <p className="muted small">
                Note: Transport, uniforms, and external exam fees are billed
                separately.
              </p>
            </div>

            <div style={{ marginTop: 14 }}>
              <Link className="btn" to="/contact">
                Request Full Prospectus
              </Link>
              <a className="btn ghost" href="/prospectus.pdf" target="_blank" rel="noreferrer">
                Download Prospectus (PDF)
              </a>
            </div>
          </div>
        </section>

        {/* ANNOUNCEMENTS */}
        <section className="section">
          <div className="container">
            <SectionTitle
              kicker="Announcements"
              title="Latest school updates"
              desc="Timely communication for parents and students."
            />

            <div className="grid-3">
              <div className="card">
                <h3>Entrance Assessment</h3>
                <p className="muted">
                  New applicants will complete a short assessment to ensure the
                  best class placement.
                </p>
                <p className="muted small">Updated: Feb 2026</p>
              </div>

              <div className="card">
                <h3>Clubs Registration</h3>
                <p className="muted">
                  Students can join Debate, STEM, Arts, and Sports clubs.
                  Limited spaces available.
                </p>
                <p className="muted small">Updated: Feb 2026</p>
              </div>

              <div className="card">
                <h3>Parent Consultation</h3>
                <p className="muted">
                  Book meetings with subject teachers to review progress and
                  learning plans.
                </p>
                <p className="muted small">Updated: Feb 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section alt">
          <div className="container">
            <SectionTitle
              kicker="Testimonials"
              title="What parents say"
              desc="Realistic demo reviews for your portfolio."
            />

            <div className="grid-3">
              <div className="card">
                <p className="muted">
                  “My child improved in confidence and results. Teachers are
                  supportive and disciplined.”
                </p>
                <div style={{ marginTop: 12, fontWeight: 900 }}>
                  — Parent, Primary
                </div>
              </div>

              <div className="card">
                <p className="muted">
                  “Strong focus on academics and values. Communication is clear
                  and timely.”
                </p>
                <div style={{ marginTop: 12, fontWeight: 900 }}>
                  — Parent, Secondary
                </div>
              </div>

              <div className="card">
                <p className="muted">
                  “The ICT program is excellent. My son loves learning practical
                  computer skills.”
                </p>
                <div style={{ marginTop: 12, fontWeight: 900 }}>
                  — Parent, ICT Club
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section">
          <div className="container cta">
            <div>
              <h2>Ready to join Bright Future Academy?</h2>
              <p className="muted">
                Submit your application and our admissions team will contact you.
              </p>
            </div>
            <Link className="btn" to="/admissions">
              Start Application
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}