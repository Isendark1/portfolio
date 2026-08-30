"use client"

import { useCallback, useRef } from "react"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"

gsap.registerPlugin(useGSAP)

export function useCaseStudyReveal() {
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {}, { scope: contentRef })

  const revealBlocks = useCallback(() => {
    const root = contentRef.current
    if (!root) return

    const blocks = root.querySelectorAll<HTMLElement>("[data-reveal-block]")
    if (blocks.length === 0) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion) {
      gsap.set(blocks, { autoAlpha: 1, y: 0 })
      return
    }

    gsap.fromTo(
      blocks,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.28,
        stagger: 0.08,
        ease: "power2.out",
        overwrite: "auto",
      },
    )
  }, [])

  return { contentRef, revealBlocks }
}
