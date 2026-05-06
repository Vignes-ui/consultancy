export default function SectionHeader({ kicker, title, text, center = false }) {
  return (
    <div className={`section-header ${center ? 'center' : ''}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
