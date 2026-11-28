// src/features/marketing/components/Approach.js
import { approach } from "@/features/marketing/content";

export default function Approach() {
  return (
    <section id="path">
      <div className="wrap">
        <span className="eyebrow">{approach.eyebrow}</span>
        <h2>{approach.title}</h2>

        <div className="steps">
          {approach.items.map((item) => (
            <div key={item.num} className="card rv">
              <div className="num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}