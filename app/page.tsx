"use client";

import { useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";

const sections = [
  { label: "Story", href: "/story" },
  { label: "Tone & Voice", href: "/tone-and-voice" },
  { label: "Brand Platform", href: "/brand-platform" },
  { label: "Logo", href: "/logo" },
  { label: "Color", href: "/color" },
  { label: "Typography", href: "/typography" },
  { label: "Device & Product", href: "/device" },
  { label: "Motion", href: "/motion" },
  { label: "Iconography", href: "/iconography" },
];

const footerLinks = [
  { label: "Logo", sub: "download", href: "#logo-download" },
  { label: "Font", sub: "download", href: "#font-download" },
  { label: "Press", sub: "kit", href: "#press-kit" },
  { label: "Work at", sub: "moomoo", href: "https://moomoo.com/careers" },
];

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <>
      <Nav activeSection="Foundations" />

      <main
        style={{
          paddingTop: 44,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          fontFamily: "'Moomoo BR', sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Section list */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateRows: `repeat(${sections.length}, 1fr)`,
            overflow: "hidden",
          }}
        >
          {sections.map((section, index) => (
            <Link
              key={section.href}
              href={section.href}
              className="section-row"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  height: "100%",
                  padding: "0 24px",
                  transform: `translateY(0.18em)${hoveredIndex === index ? " translateX(0.3em)" : ""}`,
                  fontSize: "min(10vw, 14vh)",
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  color:
                    hoveredIndex === null
                      ? "#000"
                      : hoveredIndex === index
                        ? "#000"
                        : "#ccc",
                  transition: "transform 0.35s ease, color 0.35s ease",
                }}
              >
                <span
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
                  style={{ cursor: "pointer" }}
                >
                  {section.label}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Floating card follows mouse */}
        {hoveredIndex !== null && (
          <div
            style={{
              position: "fixed",
              left: mousePos.x + 20,
              top: mousePos.y - 95,
              width: 300,
              height: 190,
              background: "#1a1a1a",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
              zIndex: 100,
              pointerEvents: "none",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 52,
                height: 52,
                background: "#FF6B00",
                borderRadius: 12,
                color: "#fff",
                fontWeight: 700,
                fontSize: 26,
                fontFamily: "'Moomoo BR', sans-serif",
              }}
            >
              m
            </span>
            <span
              style={{
                color: "#fff",
                fontSize: 30,
                fontWeight: 600,
                fontFamily: "'Moomoo BR', sans-serif",
              }}
            >
              moomoo
            </span>
          </div>
        )}

        {/* Footer */}
        <footer
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            flexShrink: 0,
          }}
        >
          {footerLinks.map((link, i) => (
            <Link key={i} href={link.href} className="footer-link">
              <span
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 400,
                  lineHeight: 1.5,
                  fontFamily: "'Moomoo BR', sans-serif",
                }}
              >
                {link.label}
                <br />
                {link.sub}
              </span>
            </Link>
          ))}
        </footer>
      </main>
    </>
  );
}
