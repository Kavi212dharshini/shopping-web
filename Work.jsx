
import futureFinanceImage from "../assets/future-finance.jpg";
import visualCultureImage from "../assets/visual-culture.jpg";
import digitalSpaceImage from "../assets/digital-space.jpg";
import beyondInterfaceImage from "../assets/beyond-interface.jpg";

const projects = [
  {
    title: "Future Finance",
    category: "WEB DESIGN / 01",
    image: futureFinanceImage,
    alt: "Financial analytics dashboard displayed on a laptop",
  },
  {
    title: "Visual Culture",
    category: "BRANDING / 02",
    image: visualCultureImage,
    alt: "Visual design system displayed on a desktop monitor",
  },
  {
    title: "Digital Space",
    category: "DEVELOPMENT / 03",
    image: digitalSpaceImage,
    alt: "Designer working on a digital project",
  },
  {
    title: "Beyond Interface",
    category: "UI / UX / 04",
    image: beyondInterfaceImage,
    alt: "Modern user interface displayed on a screen",
  },
];

function Work() {
  return (
    <section className="work section" id="work">

      <div className="section-top">
        <span>03 — SELECTED WORK</span>
        <span>OUR PROJECTS</span>
      </div>

      <h2 className="section-heading">
        Selected<br />
        <span>projects.</span>
      </h2>

      <div className="work-grid">
        {projects.map((project, index) => (
          <article className="work-card" key={project.title}>
            <div className="work-image">
              <img src={project.image} alt={project.alt} loading="lazy" />
              <span className="work-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="image-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="work-info">
              <h3>{project.title}</h3>
              <span>{project.category}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Work;
