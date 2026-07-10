"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

const sectionIds = [
  "method-of",
  "examples",
  "collections",
  "display",
  "resources",
];

export default function DevicePage() {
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
      <Sidebar activeItem="Device & Product" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content" style={{ paddingBottom: 0 }}>
        {/* Hero */}
        <section className="content-hero">
          <h1 className="content-h1" style={{ fontSize: 80 }}>
            Device &amp; Product
          </h1>
          <p className="content-intro">A Stage for Moomoo Products.</p>
        </section>

        <p className="content-body" style={{ marginBottom: 32 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>

        {/* 1 large + 3 small images */}
        <div className="content-image" />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
            margin: "16px 0 0",
          }}
        >
          <div className="content-image" style={{ margin: 0 }} />
          <div className="content-image" style={{ margin: 0 }} />
          <div className="content-image" style={{ margin: 0 }} />
        </div>

        {/* Method of secondary creation */}
        <section id="method-of" className="content-section">
          <h2 className="content-h2">Method of secondary creation</h2>
          <p className="content-body">
            To deliver a pristine visual experience and maintain absolute focus
            on product content, all redundant interface elements must be
            eliminated. Remove status bar details (time, signal, battery),
            notification badges, watchlist tabs, and the iOS home indicator.
          </p>
          <p className="content-body">
            Suppressing these native system distractions ensures the focal point
            remains entirely on the core app interface, maximizing the
            professional integrity of our showcases.
          </p>
          <div className="content-image" />
        </section>

        {/* Examples */}
        <section id="examples" className="content-section">
          <h2 className="content-h2">Examples</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginTop: 32 }}>
            {[
              {
                title: "Chart Financial Report",
                desc: "Core Request: Showing the financial report for a stock.",
              },
              {
                title: "Heatmap",
                desc: "Core Request: Insight into current popular sections.",
              },
              {
                title: "24/7 News",
                desc: "Core Request: First-hand market information.",
              },
              {
                title: "Market Monitor",
                desc: "Core Request: Receive instant market movement alerts.",
              },
            ].map((item) => (
              <div key={item.title}>
                <div className="content-image" style={{ margin: "0 0 16px" }} />
                <p style={{ fontSize: 17, fontWeight: 600, color: "#000", marginBottom: 6 }}>
                  {item.title}
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.5, color: "#666" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Collections */}
        <section id="collections" className="content-section">
          <h2 className="content-h2">Collections</h2>
          <div className="content-image" />
        </section>

        {/* Display */}
        <section id="display" className="content-section">
          <h2 className="content-h2">Display</h2>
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
