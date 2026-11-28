// src/features/marketing/components/Contact.js
"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { contactSection } from "@/features/marketing/content";

export default function Contact() {
  const [topic, setTopic] = useState(contactSection.topics[0]);
  const [sent, setSent] = useState(false);
  const { email, phone, whatsapp } = siteConfig.contact;

  // the "Become a Partner" button selects the "Partnership" topic
  useEffect(() => {
    const onTopic = (event) => setTopic(event.detail);
    window.addEventListener("wm:topic", onTopic);
    return () => window.removeEventListener("wm:topic", onTopic);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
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
              <button
                className="btn p"
                type="submit"
                style={{ justifyContent: "center" }}
              >
                Send Message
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