"use client"

import { ArrowRight, MapPin } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"
import { KapsabetMap } from "@/components/kapsabet-map"

const locations = [
  "Grandview Plaza",
  "Elgon Plaza",
  "Shakahola New Soko Areas",
  "Sonoiya Plaza",
  "Tiryo Plaza",
  "Chebut Factory",
  "NXTON Sports Building",
  "Gorissa Mall",
  "Eden Plaza",
  "Barngetuny Plaza",
  "Naivas Building",
  "Kapsabet Hospital",
  "Sogam Plaza",
  "Sheraton Building",
  "Arwos",
  "Toiyoi Plaza",
  "KEBEN Building",
  "Baraton",
]

export function Coverage() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="coverage" className="bg-[var(--route)] py-12 sm:py-14" aria-labelledby="coverage-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <ScrollAnimation>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <p className="section-label">Coverage</p>
              <h2 id="coverage-heading" className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                Kapsabet coverage check.
              </h2>
            </div>
            <button
              onClick={scrollToContact}
              className="focus-ring inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--signal)] hover:text-[var(--ink)]"
            >
              Confirm your building
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </ScrollAnimation>

        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-start">
          <ScrollAnimation delay={80}>
            <div className="overflow-hidden rounded-lg border border-[color-mix(in_oklch,var(--ink)_12%,transparent)] bg-[var(--paper)]">
              <KapsabetMap compact />
              <div className="flex items-center justify-between gap-2 border-t border-[color-mix(in_oklch,var(--ink)_10%,transparent)] px-4 py-3 text-sm text-[var(--ink-soft)]">
                <span>{locations.length} covered points</span>
                <a
                  href="https://www.openstreetmap.org/?mlat=0.20387&mlon=35.105#map=15/0.20387/35.105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--signal)] hover:text-[var(--ink)]"
                >
                  View on OpenStreetMap
                </a>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={120}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[var(--ink)] sm:grid-cols-3">
              {locations.map((location) => (
                <li key={location} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--service)]" />
                  {location}
                </li>
              ))}
            </ul>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
