// src/features/marketing/components/Consulting.js
"use client";

import { useState } from "react";
import { consulting } from "@/features/marketing/content";

export default function Consulting() {
  const [active, setActive] = useState(consulting.tabs[0].id);

  return (
    <section id="consulting" className="alt">
      <div className="wrap">
        <span className="eyebrow">{consulting.eyebrow}</span>
        <h2>{consulting.title}</h2>
        <p className="lead">{consulting.lead}</p>

        <div className="tabs" role="tablist">
          {consulting.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="tab"
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="card">
          {consulting.tabs.map((tab) => (
            <div
              key={tab.id}
              role="tabpanel"
              className={`panel${active === tab.id ? " on" : ""}`}
            >
              <h3>{tab.heading}</h3>
              <p>{tab.intro}</p>
              <div className="chips">
                {tab.chips.map((chip) => (
                  <span key={chip} className="chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}