// src/components/layout/Navbar.js
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { resolvedTheme, setTheme } = useTheme();

  // highlight the menu link of the section currently on screen
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
                    if (entry.isIntersecting) {
            setActive(entry.target.dataset.nav || `#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#top">
          <Image src={siteConfig.logo} alt="" width={38} height={38} unoptimized />
          {siteConfig.name}
        </a>

        <nav>
          <ul id="menu" className={open ? "open" : ""}>
            {siteConfig.nav.map((link) => (
              <li key={link.href}>
                <a
                  className={`l${active === link.href ? " on" : ""}`}
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="btn p"
                href="#contact"
                style={{ padding: "10px 20px" }}
                onClick={closeMenu}
              >
                Get in touch
              </a>
            </li>
            <li>
              <button
                className="icon theme-toggle"
                aria-label="Switch color theme"
                title="Switch light / dark blue"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              >
                <span className="ti-moon">☾</span>
                <span className="ti-sun">☀</span>
              </button>
            </li>
          </ul>
        </nav>

        <button
          className="icon burger"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}