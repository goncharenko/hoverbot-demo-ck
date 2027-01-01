"use client"

import { useEffect, useRef } from "react"

/*
 * Rises into place the first time it is scrolled to.
 *
 * The server renders it visible. Only once the page is live, and only if it is still below
 * the fold, is it set waiting; so with no script, or in a crawler, nothing is ever hidden.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: "div" | "section" | "li" | "article"
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    el.classList.add("ff-wait")
    const watch = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.remove("ff-wait")
          watch.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  const Component = Tag as "div"
  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`ff-reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  )
}
