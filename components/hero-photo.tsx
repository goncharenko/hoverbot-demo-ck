/*
 * The hero's streaks of light: cool mist with amber and teal light crossing the frame,
 * filling the lower half and fading up into the page (the Cirform brief's signature move).
 *
 * This is a drawn gradient, not a photograph: a handful of soft light trails standing in for
 * motion, which suits a calm collectibles page. Recorded as a known gap, not disguised as a real photo.
 */
export default function HeroPhoto() {
  return (
    <div
      aria-hidden
      className="ff-hero-photo pointer-events-none absolute inset-x-0 bottom-0 h-[62%] md:h-[68%]"
      style={{
        background:
          "radial-gradient(70% 55% at 50% 100%, #e6f0f2 0%, #edf4f5 45%, #f3f7f8 80%)",
      }}
    >
      <div
        className="ff-drift-a absolute inset-0 opacity-80"
        style={{
          background:
            "linear-gradient(100deg, transparent 10%, rgba(227,168,63,0.4) 35%, transparent 55%), linear-gradient(115deg, transparent 40%, rgba(29,107,116,0.28) 58%, transparent 78%)",
          filter: "blur(2px)",
        }}
      />
      <div
        className="ff-drift-b absolute inset-0 opacity-60"
        style={{
          background: "radial-gradient(35% 30% at 70% 30%, rgba(240,165,138,0.4), transparent 70%)",
          filter: "blur(10px)",
        }}
      />
    </div>
  )
}
