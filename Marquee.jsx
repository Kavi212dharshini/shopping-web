
function Marquee() {
  const text = "DESIGN ✳ INNOVATION ✳ TECHNOLOGY ✳ CREATIVITY ✳";

  return (
    <section className="marquee">
      <div className="marquee-track">
        <div className="marquee-content">
          <span>{text}</span>
          <span>{text}</span>
        </div>

        <div className="marquee-content" aria-hidden="true">
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
    </section>
  );
}

export default Marquee;
