"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

function ComparisonPair({
  weAre,
  weAreSub,
  weAreNot,
  weAreNotSub,
  why,
  dark = false,
}: {
  weAre: string;
  weAreSub: string;
  weAreNot: string;
  weAreNotSub: string;
  why: string;
  dark?: boolean;
}) {
  return (
    <div style={{ marginTop: 32, marginBottom: 40 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 44,
        }}
      >
        {/* We Are NOT */}
        <div
          style={{
            borderRadius: 12,
            padding: "14px 24px",
            background: dark ? "#2a2a2a" : "#1a1a1a",
            color: "#fff",
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 10,
              display: "block",
              opacity: 0.6,
            }}
          >
            We Are NOT...
          </span>
          <p style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4, marginBottom: 6 }}>
            {weAreNot}
          </p>
          <p style={{ fontSize: 13, opacity: 0.5, fontStyle: "italic" }}>
            {weAreNotSub}
          </p>
        </div>

        {/* We Are */}
        <div
          style={{
            borderRadius: 12,
            padding: "14px 24px",
            background: "#FF6B00",
            color: "#fff",
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 10,
              display: "block",
              opacity: 0.8,
            }}
          >
            We Are...
          </span>
          <p style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4, marginBottom: 6 }}>
            {weAre}
          </p>
          <p style={{ fontSize: 13, opacity: 0.6, fontStyle: "italic" }}>
            {weAreSub}
          </p>
        </div>
      </div>

      <p
        style={{
          fontSize: 15,
          lineHeight: 1.6,
          color: dark ? "#999" : "#666",
          marginTop: 16,
        }}
      >
        {why}
      </p>
    </div>
  );
}

const sectionIds = ["brand-idea", "smarter-your-money", "what-it-is"];

export default function BrandPlatformPage() {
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
      <Sidebar activeItem="Brand Platform" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content">
        {/* Hero */}
        <section className="content-hero">
          <h1 className="content-h1">Brand Platform</h1>
          <p className="content-intro">Smarter Your Money</p>
        </section>

        <div className="content-image content-image-hero" />

        {/* The brand idea */}
        <section id="brand-idea" className="content-section">
          <h2 className="content-h2">The brand idea</h2>
          <h3 className="content-h3">It all starts from what we believe in</h3>

          <p className="content-body">
            If we truly believe that Smart Money is not an exclusive club, but a
            choice...
          </p>
          <p className="content-body">
            And if we believe that our mission is to put the power of smarter
            investing into every hand...
          </p>
          <p className="content-body">
            Then our Brand Platform shouldn&apos;t describe what we sell.
            <br />
            It should describe what we enable.
            <br />
            What we will level up.
          </p>
          <p className="content-body">
            It&apos;s not going to be about features or fees.
            <br />
            There will be a time and place for that.
          </p>
          <p className="content-body">
            It&apos;s about the transformation we offer.
          </p>
          <p className="content-body">
            This is the invitation we extend to every Growth Seeker who sees
            themselves as an investor.
          </p>
        </section>

        {/* Smarter Your Money */}
        <section id="smarter-your-money" className="content-section">
          <h2 className="content-h2">Smarter Your Money</h2>

          <div className="content-image" />

          <p className="content-body">
            It&apos;s an invitation to investors to think about getting smarter
            at growing wealth. It&apos;s that simple.
          </p>
          <p className="content-body">
            It invites the user to shift their mindset from passive hoping to
            active strategizing. It signals that with the right tools, anyone can
            upgrade their financial intelligence.
          </p>

          <div className="content-callout">
            <p className="content-callout-label">
              This is not a product description.
            </p>
            <p className="content-callout-text">
              It is a Guiding Philosophy.
              <br />
              It is an invitation to transform your financial mindset.
            </p>
          </div>

          <p className="content-body">
            <strong>Think:</strong> This is where smarter investing takes place.
            It&apos;s where I level up my financial intelligence.
          </p>
          <p className="content-body">
            <strong>Feel:</strong> I have the power to make better decisions. It
            encourages me that it&apos;s possible to make my money work smart for
            me.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start", marginTop: 48 }}>
            <div className="content-image" style={{ margin: 0, position: "sticky", top: 32 }} />
            <div>
              <h3 className="content-h3" style={{ marginTop: 0 }}>Why it matters</h3>
              <p className="content-body">
                &quot;Smarter Your Money&quot; is asset-agnostic. It is timeless. It
                is emotionally resonant.
              </p>
              <p className="content-body">
                It doesn&apos;t box us into stocks, crypto, or options. It brings us
                into the mindset that unifies them all.
              </p>
              <p className="content-body">
                It&apos;s not about what we sell.
                <br />
                It&apos;s about what we enable.
              </p>
              <p className="content-body content-emphasis">
                Moomoo. Smarter Your Money.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* What it is / What it's not — full-bleed black */}
      <section
        id="what-it-is"
        style={{
          background: "#000",
          color: "#fff",
          padding: "80px 48px 100px",
          gridColumn: "2 / -1",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: 48,
          }}
        >
          <h2
            style={{
              fontSize: 48,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              color: "#fff",
              position: "sticky",
              top: 32,
              alignSelf: "start",
              margin: 0,
              paddingTop: 0,
            }}
          >
            What it is/
            <br />
            What it&apos;s not
          </h2>

          <div style={{ marginTop: 0, maxWidth: 580, marginLeft: 140 }}>
          <ComparisonPair
            dark
            weAre="A Guiding Philosophy"
            weAreSub='The "Why" behind all that we do'
            weAreNot="A Product Description"
            weAreNotSub='The "What" we do'
            why={`Describing our role ("Trading Platform") limits us to the present. A philosophy ("Smarter Your Money") guides us into the future, regardless of what new assets we add.`}
          />

          <ComparisonPair
            dark
            weAre="Emotionally Resonant"
            weAreSub="Connecting to ambition & control"
            weAreNot="Functionally Descriptive"
            weAreNotSub="Listing features & specs"
            why="Features (speed, fees) are commodities that competitors copy. Emotions (confidence, intelligence) are unique to our brand and build loyalty."
          />

          <ComparisonPair
            dark
            weAre="Asset Agnostic"
            weAreSub="Unifying Stocks, Crypto, Options"
            weAreNot="Sector-Specific"
            weAreNotSub={`Boxed into "Trading" or "Brokerage"`}
            why="If we define ourselves by the sector, we struggle when the sector evolves. If we define ourselves by the mindset, we own the entire financial journey."
          />

          <ComparisonPair
            dark
            weAre="Timeless & Evergreen"
            weAreSub="Valid in bull & bear markets"
            weAreNot="Tactical & Temporary"
            weAreNotSub="A campaign slogan for a quarter"
            why={`A product description ages poorly as the market changes. A philosophy about "being smarter" is always relevant, no matter the market cycle.`}
          />
          </div>
        </div>
      </section>
    </div>
  );
}
