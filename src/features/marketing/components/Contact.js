// src/features/marketing/components/Contact.js
"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { contactSection } from "@/features/marketing/content";

export default function Contact() {
  const [topic, setTopic] = useState(contactSection.topics[0]);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { email, phone, whatsapp } = siteConfig.contact;

  // the "Become a Partner" button selects the "Partnership" topic
  useEffect(() => {
    const onTopic = (event) => setTopic(event.detail);
    window.addEventListener("wm:topic", onTopic);
    return () => window.removeEventListener("wm:topic", onTopic);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");

      setSent(true);
      form.reset();
    } catch {
      setError("Something went wrong. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="alt">
      <div className="wrap">
        <span className="eyebrow">{contactSection.eyebrow}</span>
        <h2>{contactSection.title}</h2>

        <div className="contact">
          <div>
            <div className="ci">
              <div className="ico" style={{ margin: 0 }}>✉</div>
              <div>
                <b>Email</b>
                {email}
              </div>
            </div>
            <div className="ci">
              <div className="ico" style={{ margin: 0 }}>☎</div>
              <div>
                <b>Phone</b>
                {phone}
              </div>
            </div>
            <div className="ci">
              <div className="ico" style={{ margin: 0 }}>☏</div>
              <div>
                <b>WhatsApp</b>
                {whatsapp}
              </div>
            </div>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} style={sent ? { display: "none" } : undefined}>
              {/* honeypot: hidden from humans, bots fill it */}
              <input
                name="hp_field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px" }}
              />

              <input name="name" required placeholder="Your name" aria-label="Name" />
              <input
                name="email"
                required
                type="email"
                placeholder="Email address"
                aria-label="Email"
              />
              <select
                name="topic"
                aria-label="Topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
              >
                {contactSection.topics.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <textarea
                name="message"
                rows={4}
                placeholder="How can we help?"
                aria-label="Message"
              />

              {error && (
                <p role="alert" style={{ color: "crimson", margin: 0 }}>
                  {error}
                </p>
              )}

              <button
                className="btn p"
                type="submit"
                disabled={loading}
                style={{ justifyContent: "center" }}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>

            <div className={`ok${sent ? " on" : ""}`}>
              <div className="ico" style={{ margin: "0 auto 12px" }}>✓</div>
              <h3>{contactSection.thanksTitle}</h3>
              <p style={{ color: "var(--muted)" }}>{contactSection.thanksText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}