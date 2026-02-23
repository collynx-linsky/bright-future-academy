import { useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";
import Badge from "../components/Badge.jsx";

export default function Contact() {
  usePageTitle("Contact");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Admissions inquiry",
    message: "",
  });
  const [status, setStatus] = useState("");

  const canSend = useMemo(() => {
    if (!form.name.trim()) return false;
    if (!form.email.trim()) return false;
    if (!form.message.trim()) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return false;
    return true;
  }, [form]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!canSend) return;

    setStatus("✅ Message sent! (Demo only)");
    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "Admissions inquiry",
      message: "",
    });
  }

  return (
    <PageTransition>
      <div className="page">
        <div className="container">
          <SectionTitle
            kicker="Contact"
            title="Talk to admissions"
            desc="Quick support, clear communication, and professional follow-up."
          />

          <div className="grid-2">
            {/* Left: Contact cards + map */}
            <div className="stack-gap">
              <div className="grid-2">
                <div className="card">
                  <div className="card-top">
                    <Badge>Phone</Badge>
                    <div className="muted small">Call or WhatsApp</div>
                  </div>
                  <h3 style={{ marginTop: 10 }}>+255 700 000 000</h3>
                  <p className="muted small">Mon–Fri, 08:00–16:30</p>
                </div>
                <a className="btn ghost" href="/prospectus.pdf" target="_blank" rel="noreferrer">
                  Download Prospectus (PDF)
                </a>
                <div className="card">
                  <div className="card-top">
                    <Badge>Email</Badge>
                    <div className="muted small">Fast response</div>
                  </div>
                  <h3 style={{ marginTop: 10 }}>info@brightfuture.ac.tz</h3>
                  <p className="muted small">We reply within 24 hours (demo).</p>
                </div>
              </div>

              <div className="card">
                <div className="card-top">
                  <Badge>Office Hours</Badge>
                  <div className="muted small">School reception</div>
                </div>

                <div className="hours">
                  <div className="hours-row">
                    <div className="muted">Monday – Friday</div>
                    <div className="hours-strong">08:00 – 16:30</div>
                  </div>
                  <div className="hours-row">
                    <div className="muted">Saturday</div>
                    <div className="hours-strong">09:00 – 13:00</div>
                  </div>
                  <div className="hours-row">
                    <div className="muted">Sunday</div>
                    <div className="hours-strong">Closed</div>
                  </div>
                </div>

                <div className="divider" />

                <p className="muted">
                  Location: <b>Mwenge, Dar es Salaam</b> (Demo)
                </p>

                <div className="map-wrap" aria-label="Map">
                  {/* Demo map embed: you can replace with real Google Maps link later */}
                  <iframe
                    title="Bright Future Academy Map"
                    src="https://maps.google.com/maps?q=Mwenge%20Dar%20es%20Salaam&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="card">
              <h3>Contact Form</h3>
              <form className="form" onSubmit={onSubmit}>
                <div className="row">
                  <div>
                    <label>Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      required
                    />
                  </div>
                  <div>
                    <label>Email *</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      type="email"
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div>
                    <label>Phone (optional)</label>
                    <input name="phone" value={form.phone} onChange={onChange} />
                  </div>
                  <div>
                    <label>Subject</label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                    />
                  </div>
                </div>

                <div>
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    required
                    rows="5"
                  />
                </div>

                <button className="btn" type="submit" disabled={!canSend}>
                  Send Message
                </button>

                {status ? <p className="status">{status}</p> : null}

                <p className="muted small" style={{ marginTop: 10 }}>
                  Demo note: connect this form to a backend/API later.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}