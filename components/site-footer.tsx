"use client"

import type { PageId } from "@/components/site"

type FooterProps = {
  scrollToForm: () => void
  showPage: (id: PageId, index: number) => void
}

export function SiteFooter({ scrollToForm, showPage }: FooterProps) {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-logo">
            VideoEditing<span className="grad-text">InHyderabad</span>
          </div>
          <div className="footer-tagline">
            {
              "Hyderabad's dedicated video editing training institute. Part of the CG Creed group, Ameerpet. Training storytellers since 2014."
            }
          </div>
          <div className="footer-socials">
            <a className="fsoc" href="https://www.instagram.com/cgcreed.animation/" target="_blank" rel="noreferrer" aria-label="Instagram">
              {"\uD83D\uDCF7"}
            </a>
            <a className="fsoc" href="https://www.facebook.com/cgcreedanimation" target="_blank" rel="noreferrer" aria-label="Facebook">
              {"\uD83D\uDC4D"}
            </a>
            <a className="fsoc" href="https://www.youtube.com/@cgcreedanimation8924" target="_blank" rel="noreferrer" aria-label="YouTube">
              {"\u25B6\uFE0F"}
            </a>
            <a className="fsoc" href="https://www.linkedin.com/company/79372405/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              {"\uD83D\uDCBC"}
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Courses</h4>
          <a onClick={scrollToForm}>Video Editing</a>
          <a onClick={scrollToForm}>After Effects</a>
          <a onClick={scrollToForm}>Color Grading</a>
          <a onClick={scrollToForm}>YouTube Editing</a>
          <a onClick={scrollToForm}>Short Film Editing</a>
          <a onClick={scrollToForm}>Advanced Program</a>
        </div>
        <div className="footer-col">
          <h4>Institute</h4>
          <a onClick={() => showPage("home", 0)}>Home</a>
          <a onClick={() => showPage("about", 1)}>About Us</a>
          <a onClick={() => showPage("portfolio", 2)}>Student Work</a>
          <a onClick={() => showPage("contact", 3)}>Contact</a>
          <a href="https://cgcreed.com" target="_blank" rel="noreferrer">
            CG Creed Institute
          </a>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <a href="tel:+919859308308">+91 98 59 308 308</a>
          <a href="tel:+919859309309">+91 98 59 309 309</a>
          <a href="mailto:info@cgcreed.com">info@cgcreed.com</a>
          <a>Ameerpet, Hyderabad</a>
          <a>{"Mon\u2013Sat: 8am \u2013 8pm"}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          {"\u00A9 2025 VideoEditingInHyderabad.com \u00B7 A "}
          <a href="https://cgcreed.com" target="_blank" rel="noreferrer">
            CG Creed
          </a>
          {" Initiative \u00B7 All Rights Reserved."}
        </p>
        <p>{"Editing Stories, Creating Impact \u00B7 Made in Hyderabad"}</p>
      </div>
    </footer>
  )
}
