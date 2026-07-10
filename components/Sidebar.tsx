"use client";

import { useState } from "react";
import Link from "next/link";

const foundations = [
  {
    label: "Story",
    href: "/story",
    subs: [
      { label: "Who we are at our core", id: "who-we-are" },
      { label: "Origins", id: "origins" },
      { label: "Vision", id: "vision" },
      { label: "Milestones", id: "milestones" },
      { label: "Core investor portrait", id: "core-investor" },
    ],
  },
  {
    label: "Tone & Voice",
    href: "/tone-and-voice",
    subs: [
      { label: "Witty Insightfulness", id: "witty-insightfulness" },
      { label: "Brand personality framework", id: "brand-personality" },
      { label: "Copywriting moomoo", id: "copywriting" },
      { label: "moomoo or Moomoo", id: "moomoo-naming" },
    ],
  },
  {
    label: "Brand Platform",
    href: "/brand-platform",
    subs: [
      { label: "The brand idea", id: "brand-idea" },
      { label: "Smarter Your Money", id: "smarter-your-money" },
      { label: "What it is/ What it's not", id: "what-it-is" },
    ],
  },
  {
    label: "Logo",
    href: "/logo",
    subs: [
      { label: "Logo", id: "logo" },
      { label: "Partnerships", id: "partnerships" },
      { label: "Do & Don't", id: "do-dont" },
    ],
  },
  {
    label: "Color",
    href: "/color",
    subs: [
      { label: "Moomoo orange", id: "moomoo-orange" },
      { label: "Secondary color", id: "secondary-color" },
      { label: "Supporting color", id: "supporting-color" },
      { label: "Gradiant color", id: "gradiant-color" },
      { label: "6-3-1 Principles", id: "six-three-one" },
      { label: "Resources", id: "resources" },
    ],
  },
  {
    label: "Typography",
    href: "/typography",
    subs: [
      { label: "Usage", id: "usage" },
      { label: "Principle", id: "principle" },
      { label: "Typesetting", id: "typesetting" },
      { label: "Display", id: "display" },
      { label: "Resources", id: "resources" },
    ],
  },
  {
    label: "Device & Product",
    href: "/device",
    subs: [
      { label: "Method of secondary creation", id: "method-of" },
      { label: "Examples", id: "examples" },
      { label: "Collections", id: "collections" },
      { label: "Display", id: "display" },
      { label: "Resources", id: "resources" },
    ],
  },
  { label: "Motion", href: "/motion", subs: [] },
  { label: "Iconography", href: "/iconography", subs: [] },
];

export default function Sidebar({
  activeItem,
  activeSectionId,
}: {
  activeItem: string;
  activeSectionId?: string;
}) {
  const [expanded, setExpanded] = useState<string>(activeItem);

  return (
    <aside className="sidebar">
      {/* Logo */}
      <Link href="/" className="sidebar-logo">
        <span className="sidebar-logo-icon">m</span>
      </Link>

      {/* Foundations */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Foundations</div>
        {foundations.map((item) => (
          <div key={item.label}>
            <div className="sidebar-item-row">
              <Link
                href={item.href}
                className={`sidebar-item ${activeItem === item.label ? "active" : ""}`}
              >
                {item.label}
              </Link>
              {item.subs.length > 0 && (
                <button
                  className="sidebar-chevron"
                  onClick={() =>
                    setExpanded((prev) => (prev === item.label ? "" : item.label))
                  }
                >
                  {expanded === item.label ? "∧" : "∨"}
                </button>
              )}
            </div>
            {expanded === item.label && item.subs.length > 0 && (
              <div className="sidebar-subs">
                {item.subs.map((sub) => (
                  <a
                    key={sub.id}
                    href={`#${sub.id}`}
                    className="sidebar-sub"
                    style={activeSectionId === sub.id ? { color: "#000", fontWeight: 500 } : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(sub.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Expressions */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Expressions</div>
      </div>

      {/* Resources */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Resources</div>
      </div>
    </aside>
  );
}
