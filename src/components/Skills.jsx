import { useReveal } from "../hooks.js";

const CARDS = [
  {
    num: "01",
    title: "Front end",
    desc: "Interfaces built with React — component-driven, responsive, and fast to interact with.",
    tags: ["React", "Vite", "JavaScript (ES6+)", "CSS"],
  },
  {
    num: "02",
    title: "Back end & APIs",
    desc: "REST APIs with Node.js and Express — auth, validation, and clean route structure.",
    tags: ["Node.js", "Express", "JWT", "REST"],
  },
  {
    num: "03",
    title: "Data",
    desc: "Schema design and queries in MongoDB, modelled with Mongoose for real-world data.",
    tags: ["MongoDB", "Mongoose", "Aggregation"],
  },
  {
    num: "04",
    title: "Shipping",
    desc: "Taking a project from local dev to a deployed, monitored product.",
    tags: ["Git", "CI/CD", "Vercel", "Render"],
  },
];

export default function Skills() {
  const [headRef, headVisible] = useReveal();

  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? " is-visible" : ""}`}>
          <h2>
            What I <em>work</em> with
          </h2>
          <span className="count">The MERN stack, end to end</span>
        </div>

        <div className="skills__grid">
          {CARDS.map((c) => (
            <Card key={c.num} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ num, title, desc, tags }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`skills__card reveal${visible ? " is-visible" : ""}`}>
      <span className="num">{num}</span>
      <h3>{title}</h3>
      <p>{desc}</p>
      <ul>
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
