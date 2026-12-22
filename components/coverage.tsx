import { whatsappHref } from "@/lib/contact"
import { buildings } from "@/lib/coverage"

export function Coverage() {
  return (
    <section id="coverage" className="border-t py-14 lg:py-20" aria-labelledby="coverage-heading">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="coverage-heading">Where we cover</h2>
          <p className="mt-3 max-w-[40ch] text-ink-soft">
            {buildings.length} places so far. If yours isn’t here,{" "}
            <a
              href={whatsappHref("Hello Seacom, can you connect my building? It is: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-medium text-signal"
            >
              ask us on WhatsApp
            </a>
            .
          </p>
        </div>
        <ul className="columns-2 gap-x-8 sm:columns-3">
          {buildings.map((building) => (
            <li key={building} className="break-inside-avoid pb-3">
              {building}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
