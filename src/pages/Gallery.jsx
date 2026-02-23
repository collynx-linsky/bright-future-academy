import { useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import PageTransition from "../components/PageTransition.jsx";
import usePageTitle from "../components/usePageTitle.js";
import Modal from "../components/Modal.jsx";
import Badge from "../components/Badge.jsx";

const items = [
  {
    title: "School Campus",
    tag: "Environment",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=70",
  },
  {
    title: "Science Lab",
    tag: "Learning",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=70",
  },
  {
    title: "Library",
    tag: "Reading Culture",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=70",
  },
  {
    title: "Sports Day",
    tag: "Activities",
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1400&q=70",
  },
  {
    title: "ICT Classroom",
    tag: "Technology",
    img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1400&q=70",
  },
  {
    title: "Graduation",
    tag: "Milestones",
    img: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1400&q=70",
  },
];

export default function Gallery() {
  usePageTitle("Gallery");

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (x) =>
        x.title.toLowerCase().includes(q) || x.tag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <PageTransition>
      <div className="page">
        <div className="container">
          <SectionTitle
            kicker="Gallery"
            title="A glimpse of school life"
            desc="Click any card to view a clean lightbox preview."
          />

          <div className="gallery-tools">
            <input
              className="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search photos… (e.g. lab, sports, library)"
            />
            <div className="muted small">{filtered.length} items</div>
          </div>

          <div className="gallery">
            {filtered.map((x) => (
              <button
                className="gallery-item gallery-btn"
                key={x.title}
                onClick={() => setActive(x)}
                type="button"
              >
                <div
                  className="gallery-thumb-img"
                  style={{ backgroundImage: `url(${x.img})` }}
                  role="img"
                  aria-label={x.title}
                />
                <div className="gallery-meta">
                  <div className="gallery-title">{x.title}</div>
                  <div className="muted small">{x.tag}</div>
                </div>
              </button>
            ))}
          </div>

          <Modal
            open={!!active}
            title={active ? active.title : ""}
            onClose={() => setActive(null)}
          >
            {active ? (
              <div className="lightbox">
                <div className="lightbox-top">
                  <Badge>{active.tag}</Badge>
                  <div className="muted small">Demo gallery</div>
                </div>

                <img className="lightbox-img" src={active.img} alt={active.title} />

                <p className="muted" style={{ marginTop: 12 }}>
                  This is a portfolio demo lightbox. Replace images with real school media later.
                </p>
              </div>
            ) : null}
          </Modal>
        </div>
      </div>
    </PageTransition>
  );
}