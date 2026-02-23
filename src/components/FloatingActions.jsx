import { Link } from "react-router-dom";

export default function FloatingActions() {
  const phone = "255789236338"; // <-- change to your WhatsApp number (no +)
  const msg = encodeURIComponent(
    "Hello Bright Future Academy, I need more information about admissions."
  );

  return (
    <div className="float-actions" aria-label="Quick actions">
      <a
        className="float-btn whatsapp"
        href={`https://wa.me/${phone}?text=${msg}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        WhatsApp
      </a>

      <Link
        className="float-btn apply"
        to="/admissions"
        aria-label="Apply Now"
        title="Apply Now"
      >
        Apply Now
      </Link>
    </div>
  );
}