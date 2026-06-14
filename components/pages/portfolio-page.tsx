"use client"

import { useState } from "react"

type PortfolioProps = {
  scrollToForm: () => void
}

const filters = [
  ["all", "All Work"],
  ["edit", "Video Editing"],
  ["motion", "Motion Graphics"],
  ["color", "Color Grading"],
  ["social", "Social / YouTube"],
  ["film", "Short Film"],
]

const items = [
  {
    cat: "edit",
    bg: "linear-gradient(135deg,#e0f7fc,#b2ebf2)",
    icon: "\uD83C\uDFAC",
    label: "Video Editing",
    name: "Travel Documentary — Rajasthan",
    desc: "20-min travel doc cut in Premiere Pro. Placed student at digital media agency within 2 weeks of completing.",
  },
  {
    cat: "motion",
    bg: "linear-gradient(135deg,#f0ebff,#e0d5ff)",
    icon: "\u2728",
    label: "Motion Graphics",
    name: "Logo Reveal + Brand Ident",
    desc: "After Effects animation for tech startup. Student now works as motion designer at Pune agency.",
  },
  {
    cat: "social",
    bg: "linear-gradient(135deg,#fce4ec,#f8bbd0)",
    icon: "\uD83D\uDCF1",
    label: "YouTube / Social",
    name: "Tech Review Channel — 60 Videos",
    desc: "Full YouTube workflow: editing, thumbnails, captions. Channel hit 50K subscribers post-training.",
  },
  {
    cat: "color",
    bg: "linear-gradient(135deg,#e8f5e9,#c8e6c9)",
    icon: "\uD83C\uDF08",
    label: "Color Grading",
    name: "Cinematic Grade — Short Film \"Vaada\"",
    desc: "DaVinci Resolve colour grade for award-winning Telugu short film. Rich teal-orange film look.",
  },
  {
    cat: "film",
    bg: "linear-gradient(135deg,#fff3e0,#ffe0b2)",
    icon: "\uD83C\uDF9E\uFE0F",
    label: "Short Film",
    name: "Short Film \"Ghar\" — 18 Minutes",
    desc: "Narrative edit including sound design and title cards. Selected for Hyderabad International Film Festival.",
  },
  {
    cat: "edit",
    bg: "linear-gradient(135deg,#e8eaf6,#c5cae9)",
    icon: "\uD83D\uDCFA",
    label: "Ad Editing",
    name: "Brand TVC — 30 Second Cut",
    desc: "30-sec TV commercial cut and delivered across 3 aspect ratios. Student placed at production house.",
  },
  {
    cat: "motion",
    bg: "linear-gradient(135deg,#fbe9e7,#ffccbc)",
    icon: "\uD83C\uDF99\uFE0F",
    label: "Motion Graphics",
    name: "Podcast Visual Branding Package",
    desc: "Animated intro, lower thirds, and end screen for a 100K-subscriber podcast channel. After Effects.",
  },
  {
    cat: "color",
    bg: "linear-gradient(135deg,#e1f5fe,#b3e5fc)",
    icon: "\uD83C\uDF05",
    label: "Color Grading",
    name: "Wedding Film — Cinematic Grade",
    desc: "Warm, filmic grade for luxury wedding videography. DaVinci Resolve with custom LUT creation.",
  },
  {
    cat: "social",
    bg: "linear-gradient(135deg,#e8f5e9,#f0f4c3)",
    icon: "\uD83C\uDF73",
    label: "Social Media Reels",
    name: "Food Brand — Instagram Reels Series",
    desc: "12-reel series for food brand. Fast-cut, trending audio sync. Client's IG grew 300% in 6 weeks.",
  },
]

export function PortfolioPage({ scrollToForm }: PortfolioProps) {
  const [active, setActive] = useState("all")

  return (
    <section style={{ padding: "130px 2rem 80px", background: "var(--surface)" }}>
      <div className="container">
        <div className="eyebrow">Student Work</div>
        <h1 className="page-h1">
          Showreels That <span className="grad-text">Got People Hired</span>
        </h1>
        <p className="page-lead">
          Real editing work by our students — created during training and used to land jobs at production
          houses, agencies, and OTT platforms.
        </p>
        <div className="port-filters">
          {filters.map(([cat, label]) => (
            <button
              key={cat}
              className={`pf ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="port-grid">
          {items.map((item) => {
            const visible = active === "all" || item.cat === active
            return (
              <div
                className="port-item"
                key={item.name}
                style={{ display: visible ? "block" : "none" }}
                data-cat={item.cat}
              >
                <div className="port-thumb" style={{ background: item.bg }}>
                  {item.icon}
                </div>
                <div className="port-info">
                  <div className="port-cat">{item.label}</div>
                  <div className="port-name">{item.name}</div>
                  <div className="port-desc">{item.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="port-cta">
          <p>Want to build your own showreel? Book a free demo to see how we train.</p>
          <button className="nav-cta" onClick={scrollToForm}>
            {"Book Free Demo Class \u2192"}
          </button>
        </div>
      </div>
    </section>
  )
}
