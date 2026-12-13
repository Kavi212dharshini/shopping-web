
import { useState } from "react";

function ProjectFilter() {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    { id: 1, title: "Creative Website", category: "Web Design" },
    { id: 2, title: "Brand Identity", category: "Branding" },
    { id: 3, title: "Dashboard UI", category: "UI/UX Design" },
    { id: 4, title: "Agency Landing Page", category: "Web Design" },
    { id: 5, title: "Product Branding", category: "Branding" },
    { id: 6, title: "Mobile App Design", category: "UI/UX Design" }
  ];

  const filters = [
    "All",
    "Web Design",
    "Branding",
    "UI/UX Design"
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  const handleProjectClick = (project) => {
    alert(
      "Project: " + project.title +
      "\nCategory: " + project.category
    );
  };

  return (
    <section className="project-filter section" id="projects">

      <div className="filter-heading">
        <span>OUR PORTFOLIO</span>

        <h2>
          Explore our <span>Projects.</span>
        </h2>

        <p>
          Creative ideas transformed into digital experiences.
        </p>
      </div>

      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={
              activeFilter === filter
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="filter-grid">

        {filteredProjects.map((project) => (
          <div
            className="filter-card"
            key={project.id}
            onClick={() => handleProjectClick(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleProjectClick(project);
              }
            }}
          >

            <div className={`filter-image image-${project.id}`}>
              <span>0{project.id}</span>

              <div className="image-overlay">
                View Project ↗
              </div>
            </div>

            <div className="filter-info">
              <div>
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>

              <span>↗</span>
            </div>

          </div>
        ))}

      </div>

      <p className="project-count">
        Showing {filteredProjects.length} projects
      </p>

    </section>
  );
}

export default ProjectFilter;
