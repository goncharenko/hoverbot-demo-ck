"use client"

import { useEffect, useRef, useState } from "react"
import { money } from "@/lib/format"

/* A dollar figure that moves to its new value instead of jumping. */
export default function AnimatedMoney({ value, className = "" }: { value: number; className?: string }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const start = from.current
    if (start === value) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = value
      setShown(value)
      return
    }
    const began = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / 450)
      const eased = 1 - Math.pow(1 - t, 3)
      const next = start + (value - start) * eased
      from.current = next
      setShown(t === 1 ? value : Math.round(next))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <span className={`ff-num ${className}`}>{money(shown)}</span>
}
