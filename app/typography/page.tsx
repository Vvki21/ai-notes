"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

const sectionIds = [
  "usage",
  "principle",
  "typesetting",
  "display",
  "resources",
];

export default function TypographyPage() {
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
      <Sidebar activeItem="Typography" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content" style={{ paddingBottom: 0 }}>
        {/* Hero */}
        <section className="content-hero">
          <h1 className="content-h1">Typography</h1>
          <p className="content-intro">
            Type &amp; Weight Ensuring we stay aligned.
          </p>
        </section>

        <div className="content-image content-image-hero" />

        <section className="content-section">
          <p className="content-body">
            Moomoo BR is a sans-serif typeface. Clean and rounded, it integrates
            both elegant and rational aesthetics.
          </p>
          <p className="content-body">
            It embodies the philosophy of &quot;fine-tuned geometry&quot;&mdash;taking
            geometric design as its core, specially adjusted to deliver ideal
            results in application. With a modern and approachable tone, it
            eliminates any sense of distance, showcasing our smart, non-rigid
            side and perfectly defining our brand voice.
          </p>
          <p className="content-body">
            Please use our standard font package in all production.
          </p>

          <div className="content-image" />
        </section>

        {/* Usage */}
        <section id="usage" className="content-section">
          <h2 className="content-h2">Usage</h2>
          <p className="content-body">
            Five weights of Moomoo BR are designated for our communications.
            Choosing between these weights depends entirely on the intended
            visual impact of the project. Establishing a strict hierarchy from
            bold to light helps to ensure distinct visual contrast when combining
            multiple styles. Ideal for moments where clear information delivery
            and structural order take priority over uniform layouts.
          </p>
          <p className="content-body">
            The use of italics here should be sparse and highly intentional. For
            recommendations on applying italics within text-heavy secondary
            information or exceptional use cases, see Typography Rules.
          </p>
          <div className="content-image" />
        </section>

        {/* Principle */}
        <section id="principle" className="content-section">
          <h2 className="content-h2">Principle</h2>
          <p className="content-body">
            Regular and Medium are our default for typesetting. Establishing
            this typographic hierarchy helps to alleviate any confusion on which
            weights and widths are our principal styles. Ideal for moments where
            clear communication and brand recognition take priority over
            typographic expression and experimentation.
          </p>
          <p className="content-body">
            Typesetting here should be rigorous and detail-oriented. For
            recommendations on tracking and leading, see Typesetting.
          </p>
          <div className="content-image" />
        </section>

        {/* Typesetting */}
        <section id="typesetting" className="content-section">
          <h2 className="content-h2">Typesetting</h2>
          <div className="content-image" />

          <h3 className="content-h3">Quick reference for type</h3>
          <div className="content-image" />
          <p className="content-body" style={{ fontStyle: "italic", color: "#888", fontSize: 15 }}>
            Please Note: Adjustments and final refinements to leading and
            kerning are expected and encouraged, particularly for medium-to-large
            headline and display text.
          </p>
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
            pariatur. Excepteur sint occaecat cupidatat non proident.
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
