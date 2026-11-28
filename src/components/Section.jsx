export default function Section({ id, num, title, children }) {
  return (
    <section id={id} className="section container">
      <div className="sec-label">
        <span className="num">{num}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
