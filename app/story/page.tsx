"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

const sectionIds = ["who-we-are", "origins", "vision", "milestones", "core-investor"];

export default function StoryPage() {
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
      <Sidebar activeItem="Story" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content">
        {/* Hero */}
        <section id="who-we-are" className="content-hero" style={{ alignItems: "start" }}>
          <h1 className="content-h1">Story</h1>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#000", marginBottom: 8 }}>
              Who we are at our core
            </p>
            <p className="content-intro" style={{ marginLeft: 0, fontWeight: 700, color: "#FF6B00" }}>
              We are a financial brand that enables financial wisdom.
              And we happen to be leaders in tech and innovation.
            </p>
          </div>
        </section>

        <div className="content-image" />

        {/* Origins */}
        <section id="origins" className="content-section">
          <h2 className="content-h2">Origins</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "start",
              fontSize: 15,
              lineHeight: 1.45,
            }}
          >
            <div>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                For years, the world told us everyone had access to investing.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                Sure, there was access.
                <br />
                Anyone could have the apps.
                <br />
                Anyone could enter markets.
                <br />
                Anyone could hit Buy and Sell.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>But here&apos;s the problem:</p>
              <p className="content-body content-emphasis" style={{ fontSize: 17, lineHeight: "inherit" }}>
                Access is not the same as advantage.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                Not everyone had what the professional traders had.
                <br />
                Bloomberg Terminals. Institutional data. High-speed data feeds.
                <br />
                And that&apos;s how some rose to become known as Smart Money.
                <br />
                Not from some secret DNA, but from superior equipment.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                Our founder, Leaf saw this divide. He saw retail investors with
                the ambition of titans but the tools of amateurs. He realized
                that if you wanted to invest like a pro, you needed what the pros
                had. And he needed to level the playing field.
              </p>
            </div>
            <div
              className="content-image"
              style={{ margin: 0, position: "sticky", top: 32 }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px", marginTop: 48 }}>
            {/* Row 1: cards (auto equal height) */}
            <div style={{ background: "#FF6B00", borderRadius: 12, padding: "32px 28px" }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 12 }}>
                Our mission:
              </p>
              <p style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.3, color: "#fff", margin: 0 }}>
                To put the power of smarter investing into every hand,
                not just the select few.
              </p>
            </div>
            <div style={{ background: "#FF6B00", borderRadius: 12, padding: "32px 28px" }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 12 }}>
                Our Brand Promise:
              </p>
              <p style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.3, color: "#fff", margin: 0 }}>
                If you see yourself as an investor, you deserve the smartest
                investing tools on the planet. Just like what the pros have.
              </p>
            </div>

            {/* Row 2: gray text */}
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "#999", marginTop: 16 }}>
              We didn&apos;t just build another platform; we wanted to build an
              industry standard.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "#999", marginTop: 16 }}>
              We didn&apos;t just talk about it; we engineered it.
              2/3 of our team lives in Product Development and R&amp;D. We are a
              fintech powerhouse with a simple heart: The investor&apos;s success
              always comes first. Because the founders are investors too. And they
              believe one thing.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "start",
              marginTop: 48,
              fontSize: 15,
              lineHeight: 1.45,
            }}
          >
            <div
              className="content-image"
              style={{ margin: 0, position: "sticky", top: 32 }}
            />
            <div>
              <h3 className="content-h3" style={{ marginTop: 0 }}>
                Why call Moomoo?
              </h3>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                With our mission to put the power of smarter investing into every
                hand, we needed an identity that reframes investing success. We
                looked to the industry&apos;s most iconic symbol: The Charging
                Bull.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                For too long, The Charging Bull has been a monument of
                exclusivity. Associated with Wall Street culture, it stood as an
                imposing figure, suggesting that smart investing belonged only to
                the elites. We believed it should belong to anyone who considers
                themselves an investor.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                We called ourselves Moomoo to change this narrative. The
                universal, welcoming sound of the bull was deliberately chosen to
                retain the symbol of market strength while stripping away the
                intimidation.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                It&apos;s the voice of smart investing shared by those with our
                app in their hands.
              </p>
            </div>
          </div>
        </section>

        {/* Vision */}
        <section id="vision" className="content-section">
          <h2 className="content-h2">Vision</h2>
          <p className="content-body content-emphasis">
            To be the platform that turns today&apos;s investors into
            tomorrow&apos;s Smart Money.
          </p>
          <div className="content-image" />
        </section>

        {/* Milestones */}
        <section id="milestones" className="content-section">
          <h2 className="content-h2">Milestones</h2>
          <div className="content-image content-image-wide" />
        </section>

        {/* Core Investor Portrait */}
        <section id="core-investor" className="content-section">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "start",
              marginTop: 48,
              fontSize: 15,
              lineHeight: 1.45,
            }}
          >
            <div
              className="content-image"
              style={{ margin: 0, position: "sticky", top: 32 }}
            />
            <div>
              <h3 className="content-h3" style={{ marginTop: 0 }}>
                Core investor portrait
              </h3>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                The Growth Seekers are intermediate investors to advanced traders who
                view investing not as a gamble, but as a life skill to master. They
                don&apos;t identify as beginners, yet they still feel the weight of
                uncertainty. They know ambition alone isn&apos;t enough without the
                right equipment.
              </p>
              <p className="content-body" style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                This is exactly where Moomoo fits in. Not the sort to blindly follow
                advice, Growth Seekers prefer having intelligence to make decisions.
                By equipping them with pro-grade tools and institutional-grade data,
                we validate their belief that Smart Money is a choice, not an
                exclusive club. They are the investors we built for, the ones who
                will realize our vision by unlocking their own potential as
                tomorrow&apos;s Smart Money.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
