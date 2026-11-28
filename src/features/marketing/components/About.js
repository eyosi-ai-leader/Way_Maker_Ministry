// src/features/marketing/components/About.js
import { about } from "@/features/marketing/content";

export default function About() {
  const { vision, why } = about;

  return (
    <section id="about">
      <div className="wrap">
        <span className="eyebrow">{about.eyebrow}</span>
        <h2>{about.title}</h2>
        <p className="lead">{about.lead}</p>

        <div className="grid2">
          <div className="verse rv">
            <span className="eyebrow">{vision.eyebrow}</span>
            <p style={{ marginTop: 12 }}>{vision.text}</p>
            <p>{vision.verse}</p>
            <cite>{vision.cite}</cite>
          </div>

          <div className="card rv">
            <div className="ico">{why.icon}</div>
            <h3>{why.title}</h3>
            <p>{why.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}