
function About() {
  return (
    <section className="about section" id="about">

      <div className="section-top">
        <span>01 — THE STUDIO</span>
        <span>ABOUT NEXORA</span>
      </div>

      <div className="about-layout">

        <h2>
          We make<br />
          <span>ordinary</span> ideas<br />
          extraordinary.
        </h2>

        <div className="about-right">

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000"
              alt="Creative studio interior"
            />
          </div>

          <p>
            NEXORA is a conceptual creative studio focused
            on modern design, digital experiences and
            innovative solutions. We believe great design
            creates meaningful connections.
          </p>

          <a href="#services" className="under-link">
            EXPLORE OUR APPROACH ↗
          </a>

        </div>
      </div>

    </section>
  );
}

export default About;
