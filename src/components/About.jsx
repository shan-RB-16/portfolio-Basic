import { useReveal, useCountUp } from "../hooks.js";

const STATS = [
  { value: 3, suffix: "+", label: "Years coding" },
  { value: 12, suffix: "", label: "Projects shipped" },
  { value: 100, suffix: "", label: "MERN, top to bottom" },
];

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section className="about" id="about">
      <div className="wrap">
        <div ref={ref} className={`about__grid reveal${visible ? " is-visible" : ""}`}>
          <div className="about__portrait">
            <span className="about__initials">RB</span>
          </div>

          <div className="about__copy">
            <p className="eyebrow" style={{ marginBottom: 18 }}>About</p>
            <h2>
              Full-stack, by <em>choice</em>.
            </h2>
            <p>
              I'm <strong>Darshan RB</strong>, a MERN stack developer who likes
              owning a feature from the database to the pixel. I'm as
              comfortable modelling a MongoDB schema as I am tightening up a
              React component's re-renders.
            </p>
            <p>
              My stack of choice is <strong>MongoDB, Express, React and
              Node.js</strong> — REST APIs, JWT auth, state management, and
              deployments that don't fall over the first time real traffic
              hits them.
            </p>
            <p>
              Outside of shipping features, I'm usually reading through a
              library's source, rebuilding a UI I liked for practice, or
              tuning a slow query until it stops being slow.
            </p>

            <div className="about__stats">
              {STATS.map((s) => (
                <Stat key={s.label} {...s} visible={visible} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label, visible }) {
  const count = useCountUp(value, visible);
  return (
    <div className="about__stat">
      <b>{count}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}
