// Fallback data shown if the API (Express + MongoDB) isn't running yet.
// Once the backend is up and seeded, live data from /api/projects takes over.

const fallbackProjects = [
  {
    _id: "fallback-1",
    index: "01",
    title: "E-Commerce Platform",
    tagline:
      "A full-stack e-commerce platform built with a modern shopping experience, REST APIs, and database-driven functionality.",
    year: "2026",
    role: "Full-stack developer",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
    ],
  },

  {
    _id: "fallback-2",
    index: "02",
    title: "NIMB Banking",
    tagline:
      "A banking project developed for a Nepal-based client, involving frontend development, backend services, REST APIs, and database integration.",
    year: "2025",
    role: "Full-stack developer",
    stack: [
      "Angular",
      "Spring Boot",
      "REST APIs",
      "MongoDB",
      "JavaScript",
    ],
  },

  {
    _id: "fallback-3",
    index: "03",
    title: "State Bank of Mauritius",
    tagline:
      "A banking project focused on building reliable web application functionality with modern frontend, backend, API, and database technologies.",
    year: "2025",
    role: "Full-stack developer",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
    ],
  },
];

export default fallbackProjects;