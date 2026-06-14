"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { HomePage } from "@/components/pages/home-page"
import { AboutPage } from "@/components/pages/about-page"
import { PortfolioPage } from "@/components/pages/portfolio-page"
import { ContactPage } from "@/components/pages/contact-page"

export type PageId = "home" | "about" | "portfolio" | "contact"

const pageOrder: PageId[] = ["home", "about", "portfolio", "contact"]

// going forward (new page slides in from right), going backward (from left)
const animClasses = [
  ["anim-right", "anim-left", "anim-scale", "anim-up"],
  ["anim-left", "anim-right", "anim-up", "anim-scale"],
]

export function Site() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activePage, setActivePage] = useState<PageId>("home")
  const [animClass, setAnimClass] = useState("anim-right")
  const [mobOpen, setMobOpen] = useState(false)
  const [toastShown, setToastShown] = useState(false)

  const heroFormRef = useRef<HTMLDivElement | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showPage = useCallback(
    (id: PageId, newIndex: number) => {
      const dir = newIndex >= currentIndex ? 0 : 1
      const animOpts = animClasses[dir]
      const pick =
        animOpts[Math.abs(newIndex - currentIndex) % animOpts.length] || "anim-scale"

      setActivePage(id)
      setAnimClass(pick)
      setCurrentIndex(newIndex)
      window.scrollTo({ top: 0, behavior: "smooth" })
    },
    [currentIndex],
  )

  const scrollToForm = useCallback(() => {
    if (currentIndex !== 0) {
      showPage("home", 0)
      setTimeout(() => {
        heroFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      }, 450)
    } else {
      heroFormRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }, [currentIndex, showPage])

  const handleSubmit = useCallback(() => {
    setToastShown(true)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastShown(false), 4500)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  const navProps = { activePage, showPage, scrollToForm, mobOpen, setMobOpen, pageOrder }

  return (
    <>
      <SiteNav {...navProps} />

      <main>
        <div
          id="page-home"
          className={`page ${activePage === "home" ? `active ${animClass}` : ""}`}
        >
          <HomePage
            heroFormRef={heroFormRef}
            scrollToForm={scrollToForm}
            handleSubmit={handleSubmit}
            showPage={showPage}
          />
        </div>

        <div
          id="page-about"
          className={`page ${activePage === "about" ? `active ${animClass}` : ""}`}
        >
          <AboutPage scrollToForm={scrollToForm} showPage={showPage} />
        </div>

        <div
          id="page-portfolio"
          className={`page ${activePage === "portfolio" ? `active ${animClass}` : ""}`}
        >
          <PortfolioPage scrollToForm={scrollToForm} />
        </div>

        <div
          id="page-contact"
          className={`page ${activePage === "contact" ? `active ${animClass}` : ""}`}
        >
          <ContactPage handleSubmit={handleSubmit} />
        </div>
      </main>

      <SiteFooter scrollToForm={scrollToForm} showPage={showPage} />

      <div className={`toast ${toastShown ? "show" : ""}`} role="status" aria-live="polite">
        {"\u2705 We received your enquiry! Expect a call within 2 hours."}
      </div>
    </>
  )
}
