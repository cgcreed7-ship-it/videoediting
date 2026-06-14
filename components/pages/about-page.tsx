"use client"

import type { PageId } from "@/components/site"

type AboutProps = {
  scrollToForm: () => void
  showPage: (id: PageId, index: number) => void
}

const values = [
  ["\uD83C\uDFAF", "Outcome-Focused", "Every module is designed to get you job-ready or freelance-ready \u2014 not just software-literate."],
  ["\uD83C\uDFAC", "Craft Over Clicks", "We teach storytelling and editing theory alongside the tools \u2014 because great editors think, not just click."],
  ["\uD83D\uDC65", "Small Batches", "15 students max. Every timeline gets reviewed. Every student gets mentored \u2014 not managed."],
  ["\uD83D\uDE80", "Placement First", "We track every graduate's placement journey and support with resume, reel review, and referrals until you're hired."],
]

const aboutStats = [
  ["2014", "Year Founded"],
  ["800+", "Students Trained"],
  ["94%", "Placement Rate"],
  ["4.9\u2605", "Google Rating"],
]

export function AboutPage({ scrollToForm, showPage }: AboutProps) {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">Our Story</div>
          <h1 className="page-h1">
            Editing Stories,
            <br />
            <span className="grad-text">Creating Impact</span>
          </h1>
          <p className="page-lead">
            VideoEditingInHyderabad.com is the dedicated video editing & post-production training division of
            CG Creed — Ameerpet's most respected creative institute since 2014.
          </p>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="split">
            <div>
              <div className="eyebrow">Who We Are</div>
              <h2 className="sec-title">
                Not Just Training.
                <br />
                <span className="grad-text">A Career Launch.</span>
              </h2>
              <p className="about-body-text">
                We started as the post-production training arm of CG Creed in 2014. As demand for skilled
                editors grew — driven by OTT platforms, YouTube, and the digital ad industry — we built a
                dedicated brand and curriculum for video editing alone.
              </p>
              <p className="about-body-text">
                Every course module is designed around one question: what does it take to get hired as a
                video editor in Hyderabad's media market today?
              </p>
              <button className="nav-cta" onClick={scrollToForm}>
                {"Book a Free Demo \u2192"}
              </button>
            </div>
            <div className="about-panel">
              <div className="about-stats">
                {aboutStats.map(([num, label]) => (
                  <div className="about-stat" key={label}>
                    <div className="about-stat-num">{num}</div>
                    <div className="about-stat-label">{label}</div>
                  </div>
                ))}
              </div>
              <div className="about-note">
                <p>
                  {"\uD83C\uDF93 Part of "}
                  <strong>
                    <a href="https://cgcreed.com" target="_blank" rel="noreferrer">
                      CG Creed
                    </a>
                  </strong>{" "}
                  — Hyderabad's #1 VFX, Animation & Multimedia institute, Ameerpet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface)", padding: "80px 2rem" }}>
        <div className="container">
          <div className="text-center">
            <div className="eyebrow center">Our Values</div>
            <h2 className="sec-title center">
              What Drives <span className="grad-text">Everything</span>
            </h2>
          </div>
          <div className="values-grid">
            {values.map(([icon, title, desc]) => (
              <div className="val-card" key={title}>
                <div className="val-icon">{icon}</div>
                <div className="val-title">{title}</div>
                <div className="val-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="cta-band">
        <div className="cta-inner">
          <h2>Start Your Video Editing Career Today</h2>
          <p>Free demo class. Come see exactly how we train.</p>
          <button className="btn-white" onClick={() => showPage("contact", 3)}>
            {"Contact Us \u2192"}
          </button>
        </div>
      </div>
    </>
  )
}
