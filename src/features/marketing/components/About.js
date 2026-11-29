// src/features/marketing/components/About.js
import { about } from "@/features/marketing/content";

export default function About() {
  const { vision, why, verse } = about;

  return (
    <section id="about">
      <div className="wrap">
        <span className="eyebrow">{about.eyebrow}</span>
        <h2>{about.title}</h2>
        <p className="lead">{about.lead}</p>

        <div className="grid2">
          <div className="card rv">
            <div className="ico">{vision.icon}</div>
            <h3>{vision.title}</h3>
            <p>{vision.text}</p>
          </div>

          <div className="card rv">
            <div className="ico">{why.icon}</div>
            <h3>{why.title}</h3>
            <p>{why.text}</p>
          </div>

          <div className="verse wide rv">
            <span className="eyebrow">{verse.eyebrow}</span>
            <p>{verse.text}</p>
            <cite>{verse.cite}</cite>
          </div>
        </div>
      </div>
    </section>
  );
}