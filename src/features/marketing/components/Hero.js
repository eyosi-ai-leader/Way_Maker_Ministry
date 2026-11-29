// src/features/marketing/components/Hero.js
import Image from "next/image";
import { hero } from "@/features/marketing/content";
import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <span className="eyebrow">{hero.eyebrow}</span>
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

        <div className="art">
          <Image
            src={siteConfig.logo}
            alt="Way Maker logo mark"
            width={200}
            height={200}
            priority
            unoptimized
          />
          {hero.badges.map((badge, i) => (
            <span key={badge} className={`fb f${i}`}>
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}