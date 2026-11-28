// src/features/marketing/components/Partners.js
"use client";

import { partners } from "@/features/marketing/content";

export default function Partners() {
  // tell the contact form which topic to select
  const selectTopic = () => {
    window.dispatchEvent(
      new CustomEvent("wm:topic", { detail: partners.cta.topic })
    );
  };

  return (
    <section id="partners">
      <div className="wrap">
        <div className="cta-box rv">
          <span className="eyebrow">{partners.eyebrow}</span>
          <h2>{partners.title}</h2>
          <p>{partners.text}</p>
          <a className="btn" href="#contact" onClick={selectTopic}>
            {partners.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}