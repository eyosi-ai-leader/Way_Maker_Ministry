// src/features/marketing/components/Marquee.js
import { marqueeItems } from "@/features/marketing/content";

export default function Marquee() {
  // the list is doubled so the loop never shows a gap
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marq" aria-hidden="true">
      <div className="track">
        {items.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}