"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

const sectionIds = [
  "moomoo-orange",
  "secondary-color",
  "supporting-color",
  "gradiant-color",
  "six-three-one",
  "resources",
];

export default function ColorPage() {
  const [activeSectionId, setActiveSectionId] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleSections = new Map<string, number>();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleSections.set(id, entry.boundingClientRect.top);
            } else {
              visibleSections.delete(id);
            }

            if (visibleSections.size > 0) {
              let closest = "";
              let closestDist = Infinity;
              visibleSections.forEach((top, sId) => {
                const dist = Math.abs(top);
                if (dist < closestDist) {
                  closestDist = dist;
                  closest = sId;
                }
              });
              setActiveSectionId(closest);
            }
          });
        },
        { rootMargin: "-10% 0px -60% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="page-layout">
      <Sidebar activeItem="Color" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content" style={{ paddingBottom: 0 }}>
        {/* Hero */}
        <section className="content-hero">
          <h1 className="content-h1">Color</h1>
          <p className="content-intro">Moomoo orange is our signature</p>
        </section>

        <p className="content-body" style={{ marginBottom: 32 }}>
          Moomoo orange, complimented by white and black, form the primary
          colors of our brand palette. The foundation of our brand, they
          provide the starting point for everything we create.
        </p>

        <div className="content-image content-image-hero" />

        {/* Moomoo orange */}
        <section id="moomoo-orange" className="content-section">
          <h2 className="content-h2">Moomoo orange</h2>
          <div className="content-image" />
        </section>

        {/* Secondary color */}
        <section id="secondary-color" className="content-section">
          <h2 className="content-h2">Secondary color</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            <div className="content-image" style={{ margin: 0 }} />
            <p className="content-body" style={{ fontSize: 15, lineHeight: 1.5 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </section>

        {/* Supporting color */}
        <section id="supporting-color" className="content-section">
          <h2 className="content-h2">Supporting color</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            <div className="content-image" style={{ margin: 0 }} />
            <p className="content-body" style={{ fontSize: 15, lineHeight: 1.5 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </section>

        {/* Gradiant color */}
        <section id="gradiant-color" className="content-section">
          <h2 className="content-h2">Gradiant color</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            <div className="content-image" style={{ margin: 0 }} />
            <p className="content-body" style={{ fontSize: 15, lineHeight: 1.5 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </section>

        {/* 6-3-1 Principles */}
        <section id="six-three-one" className="content-section">
          <h2 className="content-h2">6-3-1 Principles</h2>
          <p className="content-body">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <div className="content-image" />
        </section>
      </main>

      {/* Resources — full-bleed black */}
      <section
        id="resources"
        style={{
          background: "#000",
          color: "#fff",
          padding: "80px 48px 160px",
          gridColumn: "2 / -1",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="content-h2" style={{ color: "#fff" }}>
            Resources
          </h2>
        </div>
      </section>
    </div>
  );
}
