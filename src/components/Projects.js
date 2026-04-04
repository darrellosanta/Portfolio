import React from "react";

const projectsData = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack shopping app with smooth UX and real-time cart updates.",
    link: "#",
  },
  {
    title: "Task Manager",
    description: "Real-time collaboration app for managing tasks efficiently.",
    link: "#",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio showcasing projects and skills.",
    link: "#",
  },
  {
    title: "Blog Platform",
    description: "Dynamic blog site with rich text editor and comments.",
    link: "#",
  },
];

const Projects = () => (
  <section id="projects" className="projects">
    <div className="container">
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <p
          style={{
            color: "#8b5cf6",
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "0.8rem",
            fontSize: "0.95rem",
          }}
        >
          My Work
        </p>
        <h2 style={{ fontSize: "2.8rem", fontWeight: "700", color: "white" }}>
          Featured Projects
        </h2>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2.5rem",
        }}
      >
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="project-card"
            style={{
              padding: "2rem",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(139,92,246,0.2)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "all 0.3s",
            }}
          >
            <div>
              <h3 style={{ color: "#e0e0e0", fontSize: "1.5rem", marginBottom: "0.8rem" }}>
                {project.title}
              </h3>
              <p style={{ color: "#94a3b8", lineHeight: "1.8" }}>{project.description}</p>
            </div>
            <a
              href={project.link}
              className="btn"
              style={{ marginTop: "1.5rem", display: "inline-block" }}
            >
              Live Demo
            </a>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
          .projects h2 {
            font-size: 2.2rem !important;
          }
          .projects h3 {
            font-size: 1.4rem !important;
          }
          .projects p {
            font-size: 1rem !important;
          }
        }
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 25px 60px rgba(139,92,246,0.4);
        }
      `}</style>
    </div>
  </section>
);

export default Projects;