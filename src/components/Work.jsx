import { useEffect, useState } from "react";
import { useReveal } from "../hooks.js";
import fallbackProjects from "../data/projects.js";

export default function Work() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [source, setSource] = useState("fallback"); // "fallback" | "api"
  const [headRef, headVisible] = useReveal();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setProjects(data);
          setSource("api");
        }
      })
      .catch(() => {
        // API not running yet — fallback data already in state.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal${headVisible ? " is-visible" : ""}`}>
          <h2>
            Selected <em>work</em>
          </h2>
          <span className="count">
            {source === "api" ? "Live from MongoDB" : "Sample data — connect the API"} · {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="work__list">
          {projects.map((p) => (
            <WorkRow key={p._id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkRow({ project }) {
  const [ref, visible] = useReveal();
  const Wrapper = project.liveUrl ? "a" : "div";
  const wrapperProps = project.liveUrl
    ? { href: project.liveUrl, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      ref={ref}
      className={`work__item reveal${visible ? " is-visible" : ""}`}
    >
      <span className="work__index">{project.index}</span>

      <div className="work__titlecol">
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>
      </div>

      <div className="work__stack">
        {(project.stack || []).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>

      <span className="work__year">{project.year}</span>
    </Wrapper>
  );
}
