import { useReveal } from "../hooks.js";

export default function Manifesto() {
  const [ref, visible] = useReveal();

  return (
    <section className="manifesto">
      <div className="wrap">
        <p ref={ref} className={`reveal${visible ? " is-visible" : ""}`}>
          I like <strong>problems with edges</strong> — a form that has to
          validate, an API that has to hold up, a UI that has to feel{" "}
          <em>instant</em>. MERN is just the toolkit; the goal is always the
          same: ship something that works.
        </p>
      </div>
    </section>
  );
}
