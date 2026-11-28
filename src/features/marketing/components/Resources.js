// src/features/marketing/components/Resources.js
import { resources } from "@/features/marketing/content";

export default function Resources() {
  return (
    <section id="resources">
      <div className="wrap">
        <span className="eyebrow">{resources.eyebrow}</span>
        <h2>{resources.title}</h2>
        <p className="lead">{resources.lead}</p>

        <div className="grid3">
          {resources.cards.map((card) => (
            <a key={card.title} href="#contact" className="card rv">
              <div className="ico">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}