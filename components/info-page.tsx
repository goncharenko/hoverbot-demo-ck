import PageJsonLd from "@/components/json-ld"
import AskButton from "@/components/ask-button"
import PageHeader from "@/components/page-header"
import Reveal from "@/components/reveal"
import type { InfoPage } from "@/lib/content"

/* One policy or guide page, drawn from lib/content.ts (which is copied from knowledge/). */
export default function InfoPageView({ page }: { page: InfoPage }) {
  return (
    <>
      <PageJsonLd path={page.path} />
      <PageHeader eyebrow={page.eyebrow} title={<>{page.title[0]}<em>{page.title[1]}</em></>} lead={page.lead} />
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        {page.sections.map((s) => (
          <Reveal key={s.heading} className="mt-10 border-t border-[var(--ff-ink)] pt-8 first:mt-0">
            <h2 className="ff-serif text-3xl leading-tight">{s.heading}</h2>
            {s.text?.map((t) => <p key={t} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--ff-slate)]">{t}</p>)}
            {s.list && (
              <ul className="mt-4 max-w-2xl space-y-2.5 text-[15px] leading-relaxed text-[var(--ff-slate)]">
                {s.list.map((t) => (
                  <li key={t} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ff-accent)]" /><span>{t}</span></li>
                ))}
              </ul>
            )}
            {s.steps && (
              <ol className="mt-5 grid max-w-3xl gap-3">
                {s.steps.map((t, i) => (
                  <li key={t} className="ff-frost-card flex gap-4 p-4 text-[15px]">
                    <span className="ff-serif text-2xl leading-none text-[var(--ff-accent)]">{i + 1}</span>
                    <span className="text-[var(--ff-slate)]">{t}</span>
                  </li>
                ))}
              </ol>
            )}
            {s.table && (
              <table className="mt-5 w-full max-w-xl border-collapse text-[15px]">
                <thead>
                  <tr className="border-b border-[var(--ff-line)] text-left">
                    <th className="ff-eyebrow py-2 pr-6 font-normal">{s.table.head[0]}</th>
                    <th className="ff-eyebrow py-2 font-normal">{s.table.head[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map(([a, b]) => (
                    <tr key={a} className="border-b border-[var(--ff-line)]">
                      <td className="py-2 pr-6">{a}</td>
                      <td className="py-2 text-[var(--ff-slate)]">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Reveal>
        ))}
        <div className="mt-10 border-t border-[var(--ff-line)] pt-6">
          <AskButton question={page.ask.question} className="ff-link inline-block">{page.ask.label}</AskButton>
        </div>
      </section>
    </>
  )
}
