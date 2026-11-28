// src/features/marketing/components/Hub.js
import { hub } from "@/features/marketing/content";

export default function Hub() {
  return (
    <section id="hub" className="alt">
      <div className="wrap">
        <span className="eyebrow">{hub.eyebrow}</span>
        <h2>{hub.title}</h2>
        <p className="lead">{hub.lead}</p>

        <div className="acc">
          {hub.items.map((item, i) => (
            <details key={item.title} open={i === 0}>
              <summary>{item.title}</summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}