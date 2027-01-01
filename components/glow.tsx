/*
 * The out-of-focus streaks of light behind an inner page's header.
 *
 * Drawn, not photographed: blue and magenta light trails against the deep navy, the same
 * Cirform language as the home hero but quieter. Two groups drift slowly against each other,
 * so the field is never still.
 *
 * `quiet` is the inner-page version: the same field, pushed further right and paler, so a
 * page of sizes and prices is not competing with it. The hero on the home page uses its own
 * full-bleed streak field instead (components/hero-photo.tsx).
 */
const back: { l: string; t: string; w: string; h: string; c: string; o?: number }[] = [
  { l: "52%", t: "-14%", w: "56%", h: "48%", c: "#e3eef0", o: 0.9 },
  { l: "30%", t: "30%", w: "78%", h: "76%", c: "#eaf2f3" },
  { l: "8%", t: "44%", w: "48%", h: "52%", c: "#edf3f1" },
  { l: "66%", t: "66%", w: "48%", h: "46%", c: "#e3a83f", o: 0.35 },
]
const front: { l: string; t: string; w: string; h: string; c: string; o?: number }[] = [
  { l: "24%", t: "14%", w: "40%", h: "40%", c: "#e3a83f", o: 0.45 },
  { l: "12%", t: "28%", w: "28%", h: "30%", c: "#f0a58a", o: 0.3 },
  { l: "58%", t: "34%", w: "26%", h: "28%", c: "#1d6b74", o: 0.4 },
  { l: "44%", t: "58%", w: "16%", h: "12%", c: "#f0c56b", o: 0.35 },
]

export default function Glow({ quiet = false }: { quiet?: boolean }) {
  return (
    <div
      aria-hidden
      className={
        quiet
          ? "ff-glow ff-fade pointer-events-none absolute -top-48 right-0 bottom-0 w-full opacity-40 md:w-[52%]"
          : "ff-glow ff-fade pointer-events-none absolute -top-48 right-0 bottom-0 w-full md:w-[72%]"
      }
    >
      <div className="ff-drift-a absolute inset-0" style={{ filter: "blur(60px)" }}>
        {back.map((b, i) => (
          <span key={i} className="absolute rounded-full" style={{ left: b.l, top: b.t, width: b.w, height: b.h, background: b.c, opacity: b.o ?? 1 }} />
        ))}
      </div>
      <div className="ff-drift-b absolute inset-0" style={{ filter: "blur(52px)" }}>
        {front.map((b, i) => (
          <span key={i} className="absolute rounded-full" style={{ left: b.l, top: b.t, width: b.w, height: b.h, background: b.c, opacity: b.o ?? 1 }} />
        ))}
      </div>
    </div>
  )
}
