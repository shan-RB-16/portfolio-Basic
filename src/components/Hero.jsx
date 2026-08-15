import { useEffect, useState } from "react";

const COMMANDS = [
  { prompt: "darshan@dev", cmd: "git commit -m \"ship it\"" },
  { prompt: "darshan@dev", cmd: "npm run build" },
  { prompt: "darshan@dev", cmd: "mongo connect --status" },
  { prompt: "darshan@dev", cmd: "deploy --stack MERN" },
];

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const current = COMMANDS[lineIndex % COMMANDS.length].cmd;
    let i = 0;
    setTyped("");
    const typeInterval = setInterval(() => {
      i += 1;
      setTyped(current.slice(0, i));
      if (i >= current.length) {
        clearInterval(typeInterval);
        setTimeout(() => setLineIndex((n) => n + 1), 1400);
      }
    }, 45);
    return () => clearInterval(typeInterval);
  }, [lineIndex]);

  const history = COMMANDS.slice(0, lineIndex % COMMANDS.length).slice(-2);

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow hero__eyebrow">Darshan RB — MERN Stack Developer — 2026</p>

        <h1 className="hero__title">
          I BUILD PRODUCTS THAT <em>PERFORM</em>.
        </h1>

        <div className="hero__row">
          <p className="hero__desc">
            I design and build full-stack web applications end to end —
            React interfaces, Express &amp; Node APIs, and MongoDB data
            layers that stay fast and reliable once real users show up.
          </p>

          <div className="hero__terminal" aria-hidden="true">
            <div className="hero__terminal-bar">
              <span /><span /><span />
            </div>
            <div className="hero__terminal-body">
              {history.map((h, idx) => (
                <div className="line" key={idx}>
                  <span className="prompt">{h.prompt} $</span> {h.cmd}
                </div>
              ))}
              <div className="line">
                <span className="prompt">
                  {COMMANDS[lineIndex % COMMANDS.length].prompt} $
                </span>{" "}
                {typed}
                <span className="hero__cursor" />
              </div>
            </div>
          </div>
        </div>

        <div className="hero__scroll">
          <span className="hero__scroll-line" />
          Scroll
        </div>
      </div>
    </section>
  );
}
