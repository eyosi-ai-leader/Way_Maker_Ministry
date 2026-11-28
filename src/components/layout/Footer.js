// src/components/layout/Footer.js
import { siteConfig } from "@/config/site";

const YEAR = 2026;

export default function Footer() {
  const { developer } = siteConfig;

  return (
    <footer>
      <div className="wrap">
        <span>
          © {YEAR} {siteConfig.name}. All rights reserved.
        </span>
        <span>{siteConfig.tagline}</span>

        <div className="credit">
          <span>Developed by</span>
          <a href={developer.url} target="_blank" rel="noopener noreferrer">
            {developer.name}
          </a>
          <a href={`mailto:${developer.email}`}>{developer.email}</a>
          <a href={developer.phoneHref}>{developer.phone}</a>
        </div>
      </div>
    </footer>
  );
}