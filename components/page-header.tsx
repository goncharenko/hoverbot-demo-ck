import Glow from "@/components/glow"

/* The opening of every inner page: the same serif, set low, with a quieter field beside it. */
export default function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: React.ReactNode; lead?: string }) {
  return (
    <section className="relative">
      <Glow quiet />
      <div className="relative mx-auto max-w-6xl px-5 pt-24 pb-14 sm:px-8 sm:pt-32 sm:pb-20">
        <p className="ff-eyebrow ff-rise">{eyebrow}</p>
        <h1 className="ff-display ff-rise mt-4 max-w-2xl text-5xl text-balance sm:text-6xl" style={{ animationDelay: "0.08s" }}>
          {title}
        </h1>
        {lead && (
          <p className="ff-rise mt-6 max-w-md text-[15px] leading-relaxed text-[var(--ff-slate)]" style={{ animationDelay: "0.16s" }}>
            {lead}
          </p>
        )}
      </div>
    </section>
  )
}
