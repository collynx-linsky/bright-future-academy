import { useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";
import Badge from "../components/Badge.jsx";

const PROGRAMS = [
  {
    key: "pre",
    name: "Pre-Primary",
    desc: "Foundations: literacy, numeracy, social skills, creativity.",
    subjects: ["Numbers & Shapes", "Early Reading", "Creative Arts", "Play & Motor Skills", "Story Time"],
  },
  {
    key: "primary",
    name: "Primary",
    desc: "Strong core subjects, continuous assessment, and ICT basics.",
    subjects: ["Mathematics", "English", "Kiswahili", "Science", "Social Studies", "ICT", "Sports & Health"],
  },
  {
    key: "secondary",
    name: "Secondary",
    desc: "Exam readiness, science practicals, career guidance, and clubs.",
    subjects: ["Mathematics", "English", "Biology", "Chemistry", "Physics", "Geography", "History", "ICT"],
  },
];

const TIMETABLE = [
  { time: "08:00 - 08:40", mon: "Math", tue: "English", wed: "Science", thu: "Kiswahili", fri: "Math" },
  { time: "08:40 - 09:20", mon: "English", tue: "Math", wed: "ICT", thu: "Science", fri: "English" },
  { time: "09:20 - 10:00", mon: "Science", tue: "Kiswahili", wed: "Math", thu: "English", fri: "Science" },
  { time: "10:00 - 10:30", mon: "BREAK", tue: "BREAK", wed: "BREAK", thu: "BREAK", fri: "BREAK" },
  { time: "10:30 - 11:10", mon: "ICT", tue: "Science", wed: "English", thu: "Math", fri: "ICT" },
  { time: "11:10 - 11:50", mon: "Sports", tue: "Social", wed: "Clubs", thu: "Social", fri: "Sports" },
];

export default function Academics() {
  usePageTitle("Academics");
  const [active, setActive] = useState("primary");

  const program = useMemo(
    () => PROGRAMS.find((p) => p.key === active) || PROGRAMS[1],
    [active]
  );

  return (
    <PageTransition>
      <div className="page">
        <div className="container">
          <SectionTitle
            kicker="Academics"
            title="Structured learning pathways"
            desc="Clear programs, strong subjects, and an organized timetable — portfolio demo."
          />

          {/* Tabs */}
          <div className="tabs">
            {PROGRAMS.map((p) => (
              <button
                key={p.key}
                className={`tab ${active === p.key ? "active" : ""}`}
                onClick={() => setActive(p.key)}
                type="button"
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ marginTop: 14 }}>
            {/* Program card */}
            <div className="card">
              <div className="card-top">
                <Badge>Program</Badge>
                <div className="muted small">Overview</div>
              </div>

              <h3 style={{ marginTop: 10 }}>{program.name}</h3>
              <p className="muted">{program.desc}</p>

              <div className="divider" />

              <h3>Core Subjects</h3>
              <div className="chips">
                {program.subjects.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Subjects table */}
            <div className="card">
              <div className="card-top">
                <Badge>Subjects</Badge>
                <div className="muted small">Sample structure</div>
              </div>

              <h3 style={{ marginTop: 10 }}>Assessment approach</h3>
              <p className="muted">
                Continuous assessment, class participation, assignments, and term exams.
              </p>

              <div className="divider" />

              <div className="table-card" style={{ boxShadow: "none" }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Weight</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Assignments</td>
                      <td>20%</td>
                      <td className="muted">Weekly tasks & practice</td>
                    </tr>
                    <tr>
                      <td>Tests</td>
                      <td>30%</td>
                      <td className="muted">Topic-based tests</td>
                    </tr>
                    <tr>
                      <td>Projects</td>
                      <td>10%</td>
                      <td className="muted">Presentations & group work</td>
                    </tr>
                    <tr>
                      <td>Final Exam</td>
                      <td>40%</td>
                      <td className="muted">End of term exam</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="muted small" style={{ marginTop: 10 }}>
                Demo note: Adjust weights for your real school policy.
              </p>
            </div>
          </div>

          {/* Timetable */}
          <section className="section" style={{ paddingBottom: 0 }}>
            <SectionTitle
              kicker="Timetable"
              title="Sample weekly timetable"
              desc="A clean timetable layout makes the Academics page feel real."
            />

            <div className="table-card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Mon</th>
                    <th>Tue</th>
                    <th>Wed</th>
                    <th>Thu</th>
                    <th>Fri</th>
                  </tr>
                </thead>
                <tbody>
                  {TIMETABLE.map((row) => (
                    <tr key={row.time}>
                      <td><b>{row.time}</b></td>
                      <td>{row.mon}</td>
                      <td>{row.tue}</td>
                      <td>{row.wed}</td>
                      <td>{row.thu}</td>
                      <td>{row.fri}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}