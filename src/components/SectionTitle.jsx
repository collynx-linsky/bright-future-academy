export default function SectionTitle({ kicker, title, desc }) {
  return (
    <div className="section-title">
      {kicker ? <div className="kicker">{kicker}</div> : null}
      <h2>{title}</h2>
      {desc ? <p className="muted">{desc}</p> : null}
    </div>
  );
}