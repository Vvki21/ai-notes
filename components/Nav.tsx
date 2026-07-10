"use client";

import { useState } from "react";
import Link from "next/link";

const navSections = {
  Foundations: [
    { label: "Tone & Voice", href: "/tone-and-voice" },
    { label: "Logo", href: "/logo" },
    { label: "Color", href: "/color" },
    { label: "Typography", href: "/typography" },
  ],
  Expressions: [
    { label: "Product", href: "/product" },
    { label: "Motion", href: "/motion" },
    { label: "Iconography", href: "/iconography" },
  ],
  Resources: [
    { label: "Logo Download", href: "#logo-download" },
    { label: "Font Download", href: "#font-download" },
    { label: "Press Kit", href: "#press-kit" },
  ],
};

type SectionKey = keyof typeof navSections;

export default function Nav({ activeSection }: { activeSection?: SectionKey }) {
  const [openMenu, setOpenMenu] = useState<SectionKey | null>(null);

  const toggle = (key: SectionKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        height: "44px",
        background: "#fff",
        fontFamily: "'Moomoo BR', sans-serif",
      }}
    >
      {/* Left: Logo */}
      <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            background: "#FF6B00",
            borderRadius: 5,
            color: "#fff",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: "-0.5px",
            lineHeight: 1,
          }}
        >
          m
        </span>
      </Link>

      {/* Center: Title */}
      <Link
        href="/"
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: "#000",
          textDecoration: "none",
        }}
      >
        Brand Guidelines
      </Link>

      {/* Right: Nav items */}
      <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
        {(Object.keys(navSections) as SectionKey[]).map((key) => {
          const isActive = activeSection === key;
          const isOpen = openMenu === key;

          return (
            <div key={key} style={{ position: "relative" }}>
              <button
                onClick={() => toggle(key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "4px 10px",
                  fontSize: 13,
                  fontWeight: 400,
                  color: isActive ? "#000" : "#999",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Moomoo BR', sans-serif",
                  borderRadius: 4,
                }}
              >
                {key}
                <span style={{ fontSize: 9, lineHeight: 1, opacity: 0.8 }}>
                  {isOpen || isActive ? "∧" : "∨"}
                </span>
              </button>

              {isOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    right: 0,
                    background: "#fff",
                    border: "1px solid #e5e5e5",
                    borderRadius: 8,
                    padding: "6px 0",
                    minWidth: 160,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  }}
                >
                  {navSections[key].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      style={{
                        display: "block",
                        padding: "7px 16px",
                        fontSize: 13,
                        color: "#000",
                        textDecoration: "none",
                        fontFamily: "'Moomoo BR', sans-serif",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.background = "#f5f5f5";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.background = "none";
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
