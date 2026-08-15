import { useEffect, useState } from "react";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => {
        const next = c + Math.round(Math.random() * 12) + 4;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 250);
          return 100;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`preloader${done ? " is-done" : ""}`} aria-hidden={done}>
      <span className="preloader__brand">Darshan RB — Folio '26</span>
      <span className="preloader__count">{count}%</span>
    </div>
  );
}
