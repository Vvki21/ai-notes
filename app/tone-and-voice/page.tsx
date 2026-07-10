"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";

const h4Style = {
  fontSize: 15,
  fontWeight: 600,
  lineHeight: 1.4,
  marginTop: 40,
  marginBottom: 8,
  color: "#999",
};

const cardStyle = {
  border: "1px solid #e5e5e5",
  borderRadius: 12,
  padding: "28px 32px",
  background: "#fff",
};

function ExamplePair({
  title,
  body,
  dont,
  dontNote,
  doText,
  doNote,
}: {
  title: string;
  body: string;
  dont: string;
  dontNote: string;
  doText: string;
  doNote: string;
}) {
  return (
    <div style={{ marginTop: 40, marginBottom: 48 }}>
      <h4 style={h4Style}>{title}</h4>
      <p style={{ fontSize: 14, lineHeight: 1.6, color: "#999", marginBottom: 16, maxWidth: 900 }}>{body}</p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          marginTop: 24,
          maxWidth: 900,
        }}
      >
        {/* Don't */}
        <div
          style={{
            borderRadius: 12,
            padding: "28px 32px",
            background: "#1a1a1a",
            color: "#fff",
          }}
        >
          <span
            style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, display: "block", opacity: 0.6 }}
          >
            Don&apos;t
          </span>
          <p
            style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 12 }}
          >
            {dont}
          </p>
          <p style={{ fontSize: 13, opacity: 0.5, fontStyle: "italic" }}>
            {dontNote}
          </p>
        </div>

        {/* Do */}
        <div
          style={{
            borderRadius: 12,
            padding: "28px 32px",
            background: "#FF6B00",
            color: "#fff",
          }}
        >
          <span
            style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, display: "block", opacity: 0.8 }}
          >
            Do
          </span>
          <p
            style={{ fontSize: 16, lineHeight: 1.6, marginBottom: 12 }}
          >
            {doText}
          </p>
          <p style={{ fontSize: 13, opacity: 0.6, fontStyle: "italic" }}>
            {doNote}
          </p>
        </div>
      </div>
    </div>
  );
}

const sectionIds = ["witty-insightfulness", "brand-personality", "copywriting", "moomoo-naming"];

export default function ToneAndVoicePage() {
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
      <Sidebar activeItem="Tone & Voice" activeSectionId={activeSectionId} />

      <div className="page-topbar">
        <span className="page-topbar-title">Brand Guidelines</span>
      </div>

      <main className="page-content">
        {/* Hero */}
        <section className="content-hero">
          <h1 className="content-h1">Tone & Voice</h1>
          <p className="content-intro">Witty Insightfulness</p>
        </section>

        <div className="content-image content-image-hero" />

        {/* Witty Insightfulness */}
        <section id="witty-insightfulness" className="content-section">
          <h2 className="content-h2">Witty Insightfulness</h2>
          <p className="content-body">
            We are the brand that understands the market&apos;s complexity but
            speaks with human clarity and a spark of humor. We never lecture, we
            never fear-monger, and we never hide the truth behind jargon. We make
            the complex simple, and the serious slightly fun.
          </p>
          <p className="content-body">
            Sure, investing is serious action, but some moments of humor can do
            so much in making the boring/intimidating side of investing
            approachable.
          </p>
        </section>

      </main>

        {/* Brand Personality Framework -- full-bleed black */}
        <section
          id="brand-personality"
          style={{
            background: "#000",
            color: "#fff",
            padding: "80px 48px 100px",
            gridColumn: "2 / -1",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 48,
                alignItems: "start",
                marginBottom: 48,
              }}
            >
              <h2
                style={{
                  fontSize: 48,
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                  color: "#fff",
                }}
              >
                Brand personality framework
              </h2>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#1a1a1a",
                  borderRadius: 12,
                }}
              />
            </div>

            <h3
              style={{
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
                marginTop: 48,
                marginBottom: 32,
                color: "#fff",
              }}
            >
              Brand Values
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                gap: 40,
              }}
            >
              {[
                {
                  title: "Innovative",
                  text: "We don't just chase the next big thing; we build the tools that make the next big thing possible.",
                },
                {
                  title: "Pro-grade",
                  text: "Professional tools shouldn't feel like they belong in a fortress, but in our users' hands.",
                },
                {
                  title: "User-Centric",
                  text: "Every feature launch starts with a simple question: \"Does this actually help our investor?\"",
                },
              ].map((item) => (
                <div key={item.title}>
                  <p
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: 12,
                    }}
                  >
                    {item.title}
                  </p>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "#999" }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <h3
              style={{
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
                marginTop: 64,
                marginBottom: 32,
                color: "#fff",
              }}
            >
              Brand Traits
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                gap: 40,
              }}
            >
              {[
                {
                  title: "Approachable",
                  text: "We're the friend who explains the market without making you feel like you need a PhD to understand it.",
                },
                {
                  title: "Intelligent",
                  text: "We know our stuff, but we don't show off with it. Our intelligence is in the clarity of our insights, not the complexity of our vocabulary.",
                },
                {
                  title: "Insightful",
                  text: "We say things that connect the dots and illuminate the path to smarter trading. And hopefully make you go \"Ahh...I've never thought about it this way\".",
                },
                {
                  title: "Witty",
                  text: "Investing is serious, so we aren't going to add to it. Humor and a little dash of entertainment keeps things memorable.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <p
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: 12,
                    }}
                  >
                    {item.title}
                  </p>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "#999" }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

      <div
        className="page-content"
        style={{ gridColumn: "2 / -1", paddingTop: 0 }}
      >
        {/* Copywriting moomoo */}
        <section id="copywriting" className="content-section">
          <h2 className="content-h2">Copywriting moomoo</h2>

          <h3 className="content-h3">
            Our Tone of Voice: Witty Insightfulness
          </h3>
          <p className="content-body">
            At moomoo, our personality is Witty Insightfulness. It is the
            &apos;why&apos; behind all our words. We are the brand that
            understands the market&apos;s complexity but speaks with human
            clarity and a spark of humor.
          </p>
          <p className="content-body">
            Insightful because we understand the market, the data, and the
            investor&apos;s struggle.
          </p>
          <p className="content-body">
            Witty because we know that clarity is the ultimate form of
            cut-through. And a serious topic doesn&apos;t require a boring voice.
          </p>

          <h3 className="content-h3">Our Copywriting Standard</h3>
          <p className="content-body">
            But personality alone isn&apos;t enough. To ensure our wit lands and
            our insights stick, we adhere to a strict rule of thumb: Intelligence
            Well Said.
          </p>
          <p className="content-body">
            Think of it this way: Witty Insightfulness is the soul we bring to
            the page, and Intelligence Well Said is the craft that shapes it.
          </p>
          <p className="content-body">
            Simply put, Intelligence Well Said is how Witty Insightfulness shows
            up in words.
          </p>

          <h3 className="content-h3">
            Intelligence Well Said: Some principles
          </h3>

          <ExamplePair
            title="When they smile, they learn."
            body="Serious topics don't need serious boredom. A little wit makes the insight stick. We don't use humor to hide the truth. We use it to make the truth unforgettable. If you can make them chuckle while they learn, they'll remember the lesson forever."
            dont={`"Diversification is important for managing risk in your investment portfolio."`}
            dontNote="Textbook definition. Dry."
            doText={`"Don't put all your eggs in one basket. Unless you really like omelets."`}
            doNote="Witty. Memorable. The lesson lands."
          />

          <ExamplePair
            title="Peer, not preacher."
            body="Investors are smart; they don't need a lecture on what &quot;inflation&quot; is, they need to know how it affects their grocery bill. When we talk down to them, we insult their intelligence. When we talk with them, we build trust. After all, we are peers."
            dont={`"Market volatility can present significant risks to your portfolio. Please exercise caution."`}
            dontNote="Robotic. Scary. Distant."
            doText={`"The market is having a mood swing. Here's how to stay cool when the charts go red."`}
            doNote="Relatable. Human. Solution-focused."
          />

          <ExamplePair
            title="It's only smart when it's clear, not cluttered."
            body="It is tempting to sound smart by using big words or complex sentence structures. But if the reader has to pause to decode the sentence, you've lost them. There's a difference between being smart and acting smart."
            dont={`"Let's capitalize on market inefficiencies while navigating the volatility landscape."`}
            dontNote="Confusing. Pretentious."
            doText={`"Buy the dip. Sell the hype. How to tell the difference."`}
            doNote="Rhythmic. Memorable. Unmistakable."
          />

          <ExamplePair
            title="What's this going to do for my money?"
            body={`Always ask this question. Data without direction is just noise. A stock price drop is a fact. A strategy to handle that drop is insight. State that fact, then answer the "so what".`}
            dont={`"Interest rates have increased by 25 basis points as announced by the Federal Reserve."`}
            dontNote="Fact-only. No context."
            doText={`"Rates are up. The cost of doing nothing just got a lot higher."`}
            doNote="Benefit-driven. Actionable. Relevant."
          />

          <ExamplePair
            title="The art of the reveal"
            body="We don't just report the news; we uncover the story hidden inside it. Anyone can read a headline and repeat a number. Our job is to connect the dots that the market missed."
            dont={`"We are pleased to announce that our new Level 2 data feed is now available to all users, providing deeper market insights."`}
            dontNote="Boring. Corporate. Passive."
            doText={`"Stop guessing where the buyers are. See the order book in real-time."`}
            doNote="Direct. Visual. Action-oriented."
          />

          <ExamplePair
            title="Sell the number, not the stat."
            body="Numbers don't sell themselves. A raw percentage is neutral until you give it a purpose. Your copy is the engine that turns raw data into a reason to act. The math does the calculation, it's your words that do the convincing."
            dont={`"Enjoy 4.5% APY when you sign up."`}
            dontNote="Dry. Boring. Passive."
            doText={`"Your cash shouldn't be sleeping. Let it earn 8.1% APY while you sleep. Sign up today."`}
            doNote="Reframing. Empowering."
          />
        </section>

        {/* moomoo naming */}
        <section id="moomoo-naming" className="content-section">
          <h2 className="content-h2">
            It&apos;s either moomoo or Moomoo. Simple.
          </h2>
          <p className="content-body">
            Lower case &apos;moomoo&apos; is how we project our witty insightful
            personality. There will only be two occasions where you&apos;ll see
            it as lowercase. As our wordmark and a URL.
          </p>
          <p className="content-body">
            Other than that, it will always be Moomoo. In a headline, paragraph,
            beginning of the sentence, or anywhere in the sentence. Simple as
            that.
          </p>
          <p className="content-body">
            It shall never, ever appear as MOOMOO. Shouting is never a good look.
          </p>
        </section>
      </div>
    </div>
  );
}
