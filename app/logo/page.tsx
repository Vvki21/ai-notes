"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

const sectionIds = ["logo", "partnerships", "do-dont"];

export default function LogoPage() {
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
      <Sidebar activeItem="Logo" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content">
        {/* Hero */}
        <section className="content-hero">
          <h1 className="content-h1">Logo</h1>
          <p className="content-intro">
            The common symbol across all our channels.
          </p>
        </section>

        <div className="content-image content-image-hero" />

        {/* Logo */}
        <section id="logo" className="content-section">
          <p className="content-body">
            Moomoo&apos;s logo comprises two core elements: the Bull icon and
            wordmark. This combination reinforces brand recognition and builds
            equity for our brand, ensuring cohesive representation across all
            touchpoints.
          </p>

          <div className="content-image" />

          <p className="content-body">
            Color is the first visual thing we remember, and a powerful asset in
            building brand recognition. Our color is Orange. We use it first,
            last, and for nearly everything in between.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 24,
              margin: "32px 0",
            }}
          >
            <div className="content-image" style={{ margin: 0 }} />
            <div className="content-image" style={{ margin: 0 }} />
            <div className="content-image" style={{ margin: 0 }} />
          </div>

          <h3 className="content-h3">
            Moomoo use the icon and wordmark together to build recognition and
            equity in our new logo
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 24,
              margin: "32px 0",
            }}
          >
            {[
              {
                title: "Horizontal",
                text: "Use the primary logo when the scene cannot convey the Moomoo brand clearly and the brand identity needs to be stressed. Such as OOH, flyers/leaflets, etc.",
              },
              {
                title: "Vertical",
                text: "When the horizontal logo cannot be displayed clearly and completely due to space limitation, this layout is preferred. Such as in-app pop-up, brand logo walls etc.",
              },
              {
                title: "The bull icon",
                text: "Graphic identity, only used when the scene contains clear moomoo brand information. Such as social media, website avatars, internal materials etc.",
              },
            ].map((item) => (
              <div key={item.title}>
                <div
                  className="content-image"
                  style={{ margin: "0 0 16px 0", aspectRatio: "4 / 3" }}
                />
                <p
                  style={{
                    fontSize: 17,
                    fontWeight: 600,
                    color: "#000",
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "#666" }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Partnerships */}
        <section id="partnerships" className="content-section">
          <h2 className="content-h2">Partnerships</h2>
          <p className="content-body">
            Separate element needed when three or more brand logos are shown.
            Preferred to choose moomoo brand logo more prominent lockup.
          </p>

          <div className="content-image" />
        </section>

        {/* Do & Don't */}
        <section id="do-dont" className="content-section">
          <h2 className="content-h2">Do &amp; Don&apos;t</h2>

          <div className="content-image" />
        </section>
      </main>
    </div>
  );
}
