import { useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";
import Badge from "../components/Badge.jsx";

const LEVELS = ["Pre-Primary", "Primary", "Secondary"];
const TERMS = ["Term 1", "Term 2", "Term 3"];

export default function Admissions() {
  usePageTitle("Admissions");

  const [form, setForm] = useState({
    studentName: "",
    dob: "",
    level: "Primary",
    term: "Term 1",
    parentName: "",
    phone: "",
    email: "",
    address: "",
    prevSchool: "",
    notes: "",
    agree: false,
  });

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = "Student name is required.";
    if (!form.dob) e.dob = "Date of birth is required.";
    if (!form.parentName.trim()) e.parentName = "Parent/Guardian name is required.";

    const phoneClean = form.phone.replace(/\s+/g, "");
    if (!phoneClean) e.phone = "Phone number is required.";
    else if (!/^\+?\d{9,15}$/.test(phoneClean)) e.phone = "Use a valid phone (e.g. +2557XXXXXXXX).";

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Use a valid email address.";
    }

    if (!form.agree) e.agree = "You must accept the declaration.";

    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function touch(name) {
    setTouched((t) => ({ ...t, [name]: true }));
  }

  function onSubmit(e) {
    e.preventDefault();
    // Mark all as touched to show errors
    setTouched({
      studentName: true,
      dob: true,
      parentName: true,
      phone: true,
      email: true,
      agree: true,
    });

    if (hasErrors) return;

    // Demo-only success state
    setSubmitted(true);
    setForm({
      studentName: "",
      dob: "",
      level: "Primary",
      term: "Term 1",
      parentName: "",
      phone: "",
      email: "",
      address: "",
      prevSchool: "",
      notes: "",
      agree: false,
    });
    setTouched({});
  }

  return (
    <PageTransition>
      <div className="page">
        <div className="container">
          <SectionTitle
            kicker="Admissions"
            title="Apply to Bright Future Academy"
            desc="This is a portfolio demo form with validation and success confirmation."
          />

          <div className="grid-2">
            {/* Info card */}
            <div className="card">
              <h3>Requirements</h3>
              <div className="stack">
                <div className="rowline">
                  <Badge>1</Badge>
                  <div className="muted">Completed application form</div>
                </div>
                <div className="rowline">
                  <Badge>2</Badge>
                  <div className="muted">Previous school report (if applicable)</div>
                </div>
                <div className="rowline">
                  <Badge>3</Badge>
                  <div className="muted">Birth certificate copy</div>
                </div>
                <div className="rowline">
                  <Badge>4</Badge>
                  <div className="muted">Passport photo (2)</div>
                </div>
              </div>

              <div className="divider" />

              <h3>Admission timeline</h3>
              <p className="muted">
                After submitting the form, our admissions team will contact you for assessment and placement.
              </p>
              <a className="btn ghost" href="/prospectus.pdf" target="_blank" rel="noreferrer">
                Download Prospectus (PDF)
              </a>

              {submitted ? (
                <div className="success-box">
                  ✅ Application received! (Demo) We’ll contact you shortly.
                </div>
              ) : null}
            </div>

            {/* Form card */}
            <div className="card">
              <h3>Application Form</h3>

              <form className="form" onSubmit={onSubmit}>
                <div className="row">
                  <div>
                    <label>Student Full Name *</label>
                    <input
                      name="studentName"
                      value={form.studentName}
                      onChange={onChange}
                      onBlur={() => touch("studentName")}
                      placeholder="e.g. Asha Musa"
                    />
                    {touched.studentName && errors.studentName ? (
                      <div className="field-error">{errors.studentName}</div>
                    ) : null}
                  </div>

                  <div>
                    <label>Date of Birth *</label>
                    <input
                      type="date"
                      name="dob"
                      value={form.dob}
                      onChange={onChange}
                      onBlur={() => touch("dob")}
                    />
                    {touched.dob && errors.dob ? (
                      <div className="field-error">{errors.dob}</div>
                    ) : null}
                  </div>
                </div>

                <div className="row">
                  <div>
                    <label>Level</label>
                    <select name="level" value={form.level} onChange={onChange}>
                      {LEVELS.map((x) => (
                        <option key={x} value={x}>
                          {x}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label>Intake Term</label>
                    <select name="term" value={form.term} onChange={onChange}>
                      {TERMS.map((x) => (
                        <option key={x} value={x}>
                          {x}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div>
                    <label>Parent/Guardian Name *</label>
                    <input
                      name="parentName"
                      value={form.parentName}
                      onChange={onChange}
                      onBlur={() => touch("parentName")}
                      placeholder="e.g. Fatuma Hassan"
                    />
                    {touched.parentName && errors.parentName ? (
                      <div className="field-error">{errors.parentName}</div>
                    ) : null}
                  </div>

                  <div>
                    <label>Phone *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      onBlur={() => touch("phone")}
                      placeholder="+2557XXXXXXXX"
                    />
                    {touched.phone && errors.phone ? (
                      <div className="field-error">{errors.phone}</div>
                    ) : null}
                  </div>
                </div>

                <div className="row">
                  <div>
                    <label>Email (optional)</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      onBlur={() => touch("email")}
                      placeholder="you@email.com"
                    />
                    {touched.email && errors.email ? (
                      <div className="field-error">{errors.email}</div>
                    ) : null}
                  </div>

                  <div>
                    <label>Previous School (optional)</label>
                    <input
                      name="prevSchool"
                      value={form.prevSchool}
                      onChange={onChange}
                      placeholder="Previous school name"
                    />
                  </div>
                </div>

                <div>
                  <label>Address (optional)</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={onChange}
                    placeholder="Area, City"
                  />
                </div>

                <div>
                  <label>Notes (optional)</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={onChange}
                    rows="4"
                    placeholder="Anything we should know?"
                  />
                </div>

                <div className="checkline">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={form.agree}
                    onChange={onChange}
                    onBlur={() => touch("agree")}
                    id="agree"
                  />
                  <label htmlFor="agree" className="muted">
                    I confirm the information provided is accurate. *
                  </label>
                </div>
                {touched.agree && errors.agree ? (
                  <div className="field-error">{errors.agree}</div>
                ) : null}

                <button className="btn" type="submit" disabled={hasErrors}>
                  Submit Application
                </button>

                <p className="muted small" style={{ marginTop: 10 }}>
                  Demo note: This form does not send data to a server yet.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}