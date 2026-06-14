"use client"

import type { RefObject } from "react"
import type { PageId } from "@/components/site"

type HomeProps = {
  heroFormRef: RefObject<HTMLDivElement | null>
  scrollToForm: () => void
  handleSubmit: () => void
  showPage: (id: PageId, index: number) => void
}

const courses = [
  {
    badge: "\uD83D\uDD25 Most Popular",
    badgeClass: "badge-hot",
    icon: "\uD83C\uDFAC",
    name: "Video Editing",
    desc: "Complete video editing from basics to professional. Learn Premiere Pro, multicam editing, audio sync, colour basics, and delivery workflows for broadcast & web.",
    dur: "\u23F1 3 Months \u00B7 Beginner Friendly",
  },
  {
    badge: "\u2728 High Demand",
    badgeClass: "badge-demand",
    icon: "\u2728",
    name: "After Effects & Motion Graphics",
    desc: "Create animated titles, logo reveals, explainer animations, and motion graphics for social media, ads, and broadcast using Adobe After Effects.",
    dur: "\u23F1 3 Months \u00B7 All Levels",
  },
  {
    badge: "\uD83C\uDFA8 Specialisation",
    badgeClass: "badge-career",
    icon: "\uD83C\uDF08",
    name: "Color Grading \u2014 DaVinci Resolve",
    desc: "Master professional colour science, LUT workflows, skin tone correction, and cinematic grading in DaVinci Resolve \u2014 the industry standard for colour.",
    dur: "\u23F1 6 Weeks \u00B7 Intermediate",
  },
  {
    badge: "\uD83D\uDCF1 Creator Track",
    badgeClass: "badge-hot",
    icon: "\uD83D\uDCF1",
    name: "YouTube & Reels Content Editing",
    desc: "Optimise for engagement: pacing, thumbnails, text overlays, sound design, and channel branding. Built for YouTubers and social media content creators.",
    dur: "\u23F1 6 Weeks \u00B7 Beginner Friendly",
  },
  {
    badge: "\uD83C\uDFA5 Cinematic",
    badgeClass: "badge-demand",
    icon: "\uD83C\uDF9E\uFE0F",
    name: "Short Film Editing",
    desc: "Narrative structure, continuity editing, sound design, and pacing for fiction storytelling. Work on actual short film projects with crew and directors.",
    dur: "\u23F1 2 Months \u00B7 Intermediate",
  },
  {
    badge: "\uD83C\uDFC6 Complete Program",
    badgeClass: "badge-career",
    icon: "\uD83D\uDE80",
    name: "Advanced Filmmaking & Post-Production",
    desc: "End-to-end production mastery \u2014 shooting, editing, colour, audio post, VFX compositing, and delivery. Placement-guaranteed track for serious creatives.",
    dur: "\u23F1 6 Months \u00B7 All Levels",
    featured: true,
  },
]

const checks = [
  "100% Placement Support",
  "Industry-Expert Trainers",
  "Premiere Pro \u00B7 After Effects",
  "DaVinci Resolve Included",
  "Real Film Projects",
  "Certificate on Completion",
]

const whyCards = [
  {
    icon: "\uD83C\uDF93",
    title: "Working Industry Trainers",
    desc: "Our editors actively work on films, ads, and web series \u2014 not retired practitioners teaching outdated workflows.",
  },
  {
    icon: "\uD83C\uDFAC",
    title: "Real Project Training",
    desc: "You edit actual footage \u2014 short films, YouTube videos, brand ads \u2014 and graduate with a real portfolio, not tutorial renders.",
  },
  {
    icon: "\uD83D\uDC65",
    title: "Small Batches, Big Attention",
    desc: "Max 15 students per batch. Your timeline gets reviewed, your cuts get critiqued. Individual mentoring, not crowd teaching.",
  },
  {
    icon: "\uD83C\uDFC6",
    title: "Placement Network",
    desc: "Direct connections to post-production houses, digital agencies, and media companies actively hiring editors in Hyderabad.",
  },
]

const relatedCourses = [
  ["VFX Training", "6 Months"],
  ["3D Animation", "6 Months"],
  ["Graphic Design", "3 Months"],
  ["UI / UX Design", "4 Months"],
  ["Digital Marketing", "2 Months"],
  ["Unreal Engine", "6 Months"],
]

const steps = [
  ["01", "Book Free Demo", "Fill the form above. We call within 2 hours to confirm your free demo session slot."],
  ["02", "Attend Demo Class", "Sit in a live editing session, meet the trainer, see the studio, and ask everything you need."],
  ["03", "Enroll & Create", "Join a small batch. Edit real projects under expert guidance and build your showreel."],
  ["04", "Get Placed", "Our placement team connects you with production houses, agencies, and media companies hiring now."],
]

const testimonials = [
  {
    quote:
      "\"I came in knowing nothing about Premiere Pro. Three months later I was editing a full documentary for a production house in Hyderabad. The project-based training is what made the difference.\"",
    initials: "KR",
    name: "Kiran Rao",
    role: "Video Editor @ Prime Focus, Hyderabad",
  },
  {
    quote:
      "\"The After Effects course opened doors I didn't know existed. Motion graphics work pays incredibly well. I'm now freelancing full-time \u2014 earning more than my previous 9-to-5 job.\"",
    initials: "NP",
    name: "Nandini Prasad",
    role: "Freelance Motion Designer",
  },
  {
    quote:
      "\"Small batch size was the game changer. My trainer watched every cut I made and gave real feedback. The YouTube editing course tripled my channel's watch time within a month of applying what I learned.\"",
    initials: "AM",
    name: "Arjun Mehta",
    role: "YouTube Creator \u2014 180K Subscribers",
  },
]

export function HomePage({ heroFormRef, scrollToForm, handleSubmit, showPage }: HomeProps) {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-reel-strip" />
        <div className="hero-inner">
          <div>
            <div className="hero-tag">
              <div className="hero-tag-dot" />
              <span>Admissions Open · Next Batch Starting Soon</span>
            </div>
            <h1 className="hero-title">
              Edit Stories.
              <br />
              <span className="grad-text">Create Impact.</span>
              <br />
              Learn in Hyderabad.
            </h1>
            <p className="hero-desc">
              Professional video editing courses in Hyderabad — taught by working film & media editors.
              From beginner to broadcast-ready in weeks.
            </p>
            <div className="hero-checks">
              {checks.map((c) => (
                <div className="hcheck" key={c}>
                  <div className="hcheck-icon">{"\u2713"}</div> {c}
                </div>
              ))}
            </div>
          </div>

          {/* LEAD FORM */}
          <div className="hero-form-card" ref={heroFormRef}>
            <div className="seats-pill">
              <span className="seats-text">{"\uD83C\uDFAC Only 7 seats left in next batch"}</span>
              <div className="seats-bar-wrap">
                <div className="seats-fill" />
              </div>
            </div>
            <div className="form-head">
              <h3>Book Your Free Demo Class</h3>
              <p>Experience live training before you commit. Zero pressure.</p>
            </div>
            <div className="frow">
              <div className="fg">
                <label>Full Name *</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="fg">
                <label>Phone *</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>
            <div className="fg">
              <label>Email Address</label>
              <input type="email" placeholder="your@email.com" />
            </div>
            <div className="fg">
              <label>Course Interested In *</label>
              <select defaultValue="">
                <option value="">Select course...</option>
                <option>Video Editing — 3 Months</option>
                <option>Adobe Premiere Pro — 6 Weeks</option>
                <option>After Effects & Motion Graphics — 3 Months</option>
                <option>DaVinci Resolve Color Grading</option>
                <option>YouTube Content Creation</option>
                <option>Short Film Editing</option>
                <option>Advanced Filmmaking & Post-Production — 6 Months</option>
                <option>Not Sure — Help Me Choose</option>
              </select>
            </div>
            <div className="fg">
              <label>Your Background</label>
              <select>
                <option>Student / Fresher</option>
                <option>Working Professional — Upskilling</option>
                <option>Freelancer / Content Creator</option>
                <option>Film Enthusiast</option>
              </select>
            </div>
            <button className="form-btn" onClick={handleSubmit}>
              {"\uD83C\uDFAC Book My Free Demo Class \u2192"}
            </button>
            <div className="form-note">{"\uD83D\uDD12 No spam. We'll only call to confirm your demo slot."}</div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <div className="stats-band">
        <div className="stats-inner">
          <div>
            <div className="stat-num">
              800<span className="sym">+</span>
            </div>
            <div className="stat-label">Students Trained</div>
            <div className="stat-sub">Editors, YouTubers, Filmmakers</div>
          </div>
          <div>
            <div className="stat-num">
              10<span className="sym">+</span>
            </div>
            <div className="stat-label">Years of Excellence</div>
            <div className="stat-sub">Since 2014, Ameerpet</div>
          </div>
          <div>
            <div className="stat-num">
              94<span className="sym">%</span>
            </div>
            <div className="stat-label">Placement Rate</div>
            <div className="stat-sub">Within 3 months of course</div>
          </div>
          <div>
            <div className="stat-num">
              4.9<span className="sym">{"\u2605"}</span>
            </div>
            <div className="stat-label">Google Rating</div>
            <div className="stat-sub">From 250+ student reviews</div>
          </div>
        </div>
      </div>

      {/* COURSES */}
      <section>
        <div className="container">
          <div className="eyebrow">Our Courses</div>
          <h2 className="sec-title">
            Skills That Get You <span className="grad-text">Hired</span>
          </h2>
          <p className="sec-body">
            Short-term and long-term video editing programs taught by working media professionals — using
            industry tools and real projects.
          </p>
          <div className="courses-grid">
            {courses.map((c) => (
              <div className={`course-card ${c.featured ? "featured" : ""}`} key={c.name}>
                <div className="cc-top">
                  <div className={`cc-badge ${c.badgeClass}`}>{c.badge}</div>
                  <div className="cc-icon">{c.icon}</div>
                  <div className="cc-name">{c.name}</div>
                  <div className="cc-desc">{c.desc}</div>
                </div>
                <div className="cc-foot">
                  <div className="cc-dur">{c.dur}</div>
                  <div className="cc-arrow" onClick={scrollToForm}>
                    {"Enroll \u2192"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-bg">
        <div className="container">
          <div className="split">
            <div>
              <div className="eyebrow">Why Choose Us</div>
              <h2 className="sec-title">
                Editing Skills Built for <span className="grad-text">Real Careers</span>
              </h2>
              <p className="sec-body">
                We train editors who can walk into any studio, production house, or YouTube channel on day
                one. Not just software — storytelling craft.
              </p>
              <div className="hero-actions">
                <button className="nav-cta" onClick={() => showPage("about", 1)}>
                  {"Our Story \u2192"}
                </button>
                <button className="btn-outline" onClick={scrollToForm}>
                  Book Free Demo
                </button>
              </div>
            </div>
            <div className="why-grid">
              {whyCards.map((w) => (
                <div className="why-card" key={w.title}>
                  <div className="why-icon">{w.icon}</div>
                  <div className="why-title">{w.title}</div>
                  <div className="why-desc">{w.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CG CREED BRIDGE */}
      <div className="bridge">
        <div className="bridge-inner">
          <div>
            <div className="eyebrow" style={{ WebkitTextFillColor: "rgba(0,180,216,0.9)" }}>
              Part of CG Creed
            </div>
            <div className="bridge-title">
              More Than <br />
              <span className="grad-text">Video Editing</span>
            </div>
            <p className="bridge-body">
              VideoEditingInHyderabad.com is part of CG Creed — Hyderabad's #1 creative institute. Video
              editing students can expand into VFX, 3D animation, graphic design, and digital marketing, all
              within the same ecosystem at Ameerpet.
            </p>
            <a href="https://cgcreed.com" target="_blank" rel="noreferrer" className="bridge-btn">
              {"Explore CG Creed \u2192"}
            </a>
          </div>
          <div className="bridge-card">
            <div className="bridge-card-label">Related Courses at CG Creed</div>
            <div className="bridge-courses">
              {relatedCourses.map(([name, badge]) => (
                <div className="brow" key={name}>
                  <span className="brow-name">{name}</span>
                  <span className="brow-badge">{badge}</span>
                </div>
              ))}
            </div>
            <div className="bridge-foot">Ameerpet Main Road, Hyderabad · +91 98 59 308 308</div>
          </div>
        </div>
      </div>

      {/* PROCESS */}
      <section>
        <div className="container">
          <div className="text-center">
            <div className="eyebrow center">How It Works</div>
            <h2 className="sec-title center">
              From Enquiry to <span className="grad-text">Employment</span>
            </h2>
          </div>
          <div className="process-steps">
            {steps.map(([num, title, desc]) => (
              <div className="process-step" key={num}>
                <div className="step-circle">{num}</div>
                <div className="step-title">{title}</div>
                <div className="step-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi-bg">
        <div className="container">
          <div className="eyebrow center">Student Reviews</div>
          <h2 className="sec-title center">
            Editors Who <span className="grad-text">Got Placed</span>
          </h2>
          <div className="testi-grid">
            {testimonials.map((t) => (
              <div className="testi-card" key={t.name}>
                <div className="testi-stars">{"\u2605\u2605\u2605\u2605\u2605"}</div>
                <div className="testi-quote-text">{t.quote}</div>
                <div className="testi-author">
                  <div className="tav">{t.initials}</div>
                  <div>
                    <div className="tav-name">{t.name}</div>
                    <div className="tav-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-band">
        <div className="cta-inner">
          <h2>Come Edit With Us. One Class Changes Everything.</h2>
          <p>Free demo. No commitment. Real, hands-on editing experience.</p>
          <button className="btn-white" onClick={scrollToForm}>
            {"Book My Free Demo Class \u2192"}
          </button>
        </div>
      </div>
    </>
  )
}
