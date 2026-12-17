"use client"

import { Building2, Clock3, Headphones, MapPinned, UsersRound } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"

const facts = [
  { icon: Building2, label: "Office", value: "Eden Plaza, 3rd Floor" },
  { icon: MapPinned, label: "Area", value: "Kapsabet and Nandi routes" },
  { icon: UsersRound, label: "Customers", value: "Homes, offices, shops" },
  { icon: Clock3, label: "Hours", value: "Mon-Fri 8-5, Sat 9-2" },
  { icon: Headphones, label: "Support", value: "Phone and WhatsApp" },
]

export function About() {
  return (
    <section id="about" className="bg-[var(--field)] py-12 sm:py-14" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <ScrollAnimation>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <p className="section-label">Local proof</p>
            <h2 id="about-heading" className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
              A visible Kapsabet team.
            </h2>
          </div>

          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map((item) => (
              <div key={item.label} className="flex gap-3">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal)]" />
                <div>
                  <dt className="text-sm text-[var(--ink-soft)]">{item.label}</dt>
                  <dd className="mt-0.5 font-medium leading-6 text-[var(--ink)]">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </ScrollAnimation>
      </div>
    </section>
  )
}
