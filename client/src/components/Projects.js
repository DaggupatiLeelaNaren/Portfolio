import "./Projects.css";

const projects = [
  {
    title: "🎮 Bingo Game",
    description:
      "An interactive React.js Bingo game featuring a 5×5 board, Computer-powered gameplay, and multiplayer challenges.",
    demo: "https://daggupatileelanaren.github.io/bingo/",
    code: "https://github.com/DaggupatiLeelaNaren/bingo",
  },
  {
    title: "ResolveIQ – Intelligent Query Resolution Platform",
    description:
      "A full-stack query resolution platform built with React.js, TypeScript, FastAPI, and PostgreSQL for efficient query tracking and management.",
    demo: "https://daggupatileelanaren.github.io/ResolveIQ/",
    code: "https://github.com/DaggupatiLeelaNaren/ResolveIQ",
  },
  {
    title: "🔐 Register-Login Page",
    description:
      "A simple, responsive Register and Login Page built using HTML, CSS, and JavaScript.",
    demo: "https://daggupatileelanaren.github.io/---Register---Login-Page/",
    code: "https://github.com/DaggupatiLeelaNaren/---Register---Login-Page",
  },
  {
    title: "TransitChain – Multimodal Transportation Platform",
    description:
      "Developed TransitChain, a multimodal transportation platform that optimizes end-to-end journeys using intelligent route planning, real-time tracking, and time, cost, and transfer-based optimization.",
    demo: "https://daggupatileelanaren.github.io/transitchain/",
    code: "https://github.com/DaggupatiLeelaNaren/TransitChain",
  },
  {
    title: "🌱 PlantCare AI – Deep Learning-Based Plant Disease Detection System",
    description:
      "Developed PlantCare AI, a deep learning-based plant disease detection system using CNN models to identify plant infections from leaf images and provide disease insights for early diagnosis.",
    demo: "https://daggupatileelanaren.github.io/PlantCareAI/",
    code: "https://github.com/DaggupatiLeelaNaren/PlantCareAI",
  },
  {
    title: "Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio showcasing my technical skills, projects, certifications, and professional achievements using modern web technologies.",
    demo: "#",
    code: "#",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h1 className="section-title">Featured Projects</h1>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <button className="details-btn">
              View Details
            </button>

            <div className="project-links">
              <a href={project.demo}>Demo</a>
              <a href={project.code}>Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;