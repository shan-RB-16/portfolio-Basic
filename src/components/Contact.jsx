import { useState } from "react";
import { useReveal } from "../hooks.js";

const initialForm = { name: "", email: "", budget: "", message: "" };

export default function Contact() {
  const [ref, visible] = useReveal();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("ok");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Could not send message. Please try again.");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div ref={ref} className={`reveal${visible ? " is-visible" : ""}`}>
          <div className="contact__top">
            <p className="eyebrow" style={{ marginBottom: 18 }}>Contact</p>
            <h2>
              Got a project? <em>Let's talk.</em>
            </h2>
            <p>
              Tell me a bit about what you're building and I'll get back to
              you within a day or two.
            </p>
          </div>

          <div className="contact__grid">
            <form onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="budget">Budget (optional)</label>
                <select id="budget" name="budget" value={form.budget} onChange={handleChange}>
                  <option value="">Not sure yet</option>
                  <option value="< $1k">Under ₹1k</option>
                  <option value="$1k - $5k">₹1k – ₹5k</option>
                  <option value="₹5k+">₹5k+</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange} required />
              </div>

              <button className="submit-btn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              {status === "ok" && (
                <p className="form-note ok">Thanks — your message is in. I'll reply soon.</p>
              )}
              {status === "error" && <p className="form-note err">{errorMsg}</p>}
            </form>

            <div className="contact__side">
              <div className="contact__block">
                <h4>Say hi</h4>
                <a href="mailto:shanworks16@gmail.com">shanworks16@gmail.com</a>
              </div>
              <div className="contact__block">
                <h4>Elsewhere</h4>
                <div className="contact__socials">
                  <a href="https://github.com/Darshan-RB" target="_blank" rel="noreferrer">GitHub</a>
                  <a href="https://www.linkedin.com/in/darshan-rb-345220251/" target="_blank" rel="noreferrer">LinkedIn</a>
                  <a href="https://discord.com/users/801773878216359937" target="_blank" rel="noreferrer">Discord</a>
                </div>
              </div>
              <div className="contact__block">
                <h4>Status</h4>
                <span>Open to freelance &amp; full-time roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
