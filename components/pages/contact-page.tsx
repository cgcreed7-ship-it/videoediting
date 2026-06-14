"use client"

type ContactProps = {
  handleSubmit: () => void
}

export function ContactPage({ handleSubmit }: ContactProps) {
  return (
    <section style={{ padding: "130px 2rem 100px" }}>
      <div className="container">
        <div className="eyebrow">Get In Touch</div>
        <h1 className="page-h1">
          Let's Talk About <span className="grad-text">Your Future</span>
        </h1>
        <p className="page-lead" style={{ maxWidth: 500, marginBottom: 0 }}>
          Have questions about our courses? Want to speak with a trainer? We respond within 2 business hours.
        </p>
        <div className="contact-grid">
          <div className="cinfo">
            <div className="c-card">
              <div className="c-card-icon">{"\uD83D\uDCDE"}</div>
              <div className="c-card-title">Call / WhatsApp</div>
              <div className="c-card-val">
                <a href="tel:+919859308308">+91 98 59 308 308</a>
                <br />
                <a href="tel:+919859309309">+91 98 59 309 309</a>
              </div>
            </div>
            <div className="c-card">
              <div className="c-card-icon">{"\u2709\uFE0F"}</div>
              <div className="c-card-title">Email Us</div>
              <div className="c-card-val">
                <a href="mailto:info@cgcreed.com">info@cgcreed.com</a>
              </div>
            </div>
            <div className="c-card">
              <div className="c-card-icon">{"\uD83D\uDCCD"}</div>
              <div className="c-card-title">Visit Our Institute</div>
              <div className="c-card-val">
                Ameerpet Main Road,
                <br />
                Hyderabad, Telangana — 500016
              </div>
            </div>
            <div className="c-card">
              <div className="c-card-icon">{"\uD83D\uDD50"}</div>
              <div className="c-card-title">Training Hours</div>
              <div className="c-card-val">
                Monday – Saturday: 8:00 AM – 8:00 PM
                <br />
                Sunday: Enquiry & counselling only
              </div>
            </div>
            <div className="map-box">
              {"\uD83D\uDCCD Ameerpet, Hyderabad"}
              <span>View on Google Maps</span>
            </div>
            <div className="cgcreed-box">
              <p>
                <strong>{"\uD83C\uDF93 Explore More at CG Creed"}</strong>
                Looking for VFX, Animation, Graphic Design, or UI/UX courses? Visit{" "}
                <a href="https://cgcreed.com" target="_blank" rel="noreferrer" style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}>
                  cgcreed.com
                </a>{" "}
                for the full catalogue.
              </p>
            </div>
          </div>

          <div className="contact-form-wrap">
            <h3>Send Us a Message</h3>
            <p>We'll reply within 2 business hours.</p>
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
              <label>Email</label>
              <input type="email" placeholder="your@email.com" />
            </div>
            <div className="fg">
              <label>What are you enquiring about?</label>
              <select defaultValue="">
                <option value="">Select...</option>
                <option>Video Editing Course Details</option>
                <option>After Effects / Motion Graphics</option>
                <option>Fees & Payment Plans</option>
                <option>Batch Timing & Schedule</option>
                <option>Placement Support</option>
                <option>Free Demo Class</option>
                <option>Other</option>
              </select>
            </div>
            <div className="fg">
              <label>Message</label>
              <textarea rows={4} placeholder="Any specific questions? We're happy to help." />
            </div>
            <button className="form-btn" onClick={handleSubmit}>
              {"Send My Enquiry \u2192"}
            </button>
            <div className="form-note" style={{ marginTop: 12 }}>
              {"\uD83D\uDD12 Confidential. We'll only use your contact to respond."}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
