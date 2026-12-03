"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { hero, heroImages } from "@/features/marketing/content";

const INTERVAL = 5000;

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % heroImages.length),
      INTERVAL
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        {heroImages.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            priority={i === 0}
            className="hero-slide"
            style={{ opacity: i === active ? 1 : 0 }}
          />
        ))}
        <div className="hero-veil" />
      </div>

      <div className="wrap">
        <div className="hero-copy">
          <h1>
            {hero.title.map((part, i) =>
              part.em ? <em key={i}>{part.em}</em> : part.text
            )}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="cta">
            <a className="btn p" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
            <a className="btn s" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}