"use client"

import { useEffect, useState } from "react"
import type { PageId } from "@/components/site"
import Image from "next/image";

type NavProps = {
  activePage: PageId
  showPage: (id: PageId, index: number) => void
  scrollToForm: () => void
  mobOpen: boolean
  setMobOpen: (open: boolean) => void
  pageOrder: PageId[]
}

const links: { id: PageId; label: string; index: number }[] = [
  { id: "home", label: "Home", index: 0 },
  { id: "about", label: "About", index: 1 },
  { id: "portfolio", label: "Student Work", index: 2 },
  { id: "contact", label: "Contact", index: 3 },
]

export function SiteNav({ activePage, showPage, scrollToForm, mobOpen, setMobOpen }: NavProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="logo-wrap" onClick={() => showPage("home", 0)}>
         <Image
    src="/videoeditinginhyderabad.png"
    alt="Video Editing In Hyderabad Logo"
    width={100}
    height={100}
    className="logo-img"
  />
        </div>
        <div className="nav-links">
          {links.map((l) => (
            <a
              key={l.id}
              className={activePage === l.id ? "active" : ""}
              onClick={() => showPage(l.id, l.index)}
            >
              {l.label}
            </a>
          ))}
        </div>
        <button className="nav-cta" onClick={scrollToForm}>
          {"\uD83C\uDFAC Book Free Demo"}
        </button>
        <button className="mob-toggle" aria-label="Toggle menu" onClick={() => setMobOpen(!mobOpen)}>
          {"\u2630"}
        </button>
      </nav>

      <div className={`mobile-menu ${mobOpen ? "open" : ""}`}>
        {links.map((l) => (
          <a
            key={l.id}
            onClick={() => {
              showPage(l.id, l.index)
              setMobOpen(false)
            }}
          >
            {l.label}
          </a>
        ))}
        <a
          style={{ fontWeight: 600 }}
          className="grad-text"
          onClick={() => {
            scrollToForm()
            setMobOpen(false)
          }}
        >
          {"Book Free Demo \u2192"}
        </a>
      </div>
    </>
  )
}
