"use client"

import { ClipboardCheck, Headphones, Infinity, Wrench } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"

const items = [
  { icon: Infinity, title: "Unlimited data", text: "No daily caps." },
  { icon: ClipboardCheck, title: "Site survey", text: "Building and route checked first." },
  { icon: Wrench, title: "Clean install", text: "Cable, router, speed test." },
  { icon: Headphones, title: "Local support", text: "Phone and WhatsApp desk." },
]

export function Features() {
  return (
    <section id="features" className="bg-[var(--paper)] py-12 sm:py-14" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <ScrollAnimation>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <p className="section-label">How it works</p>
            <h2 id="features-heading" className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
              Simple install path.
            </h2>
          </div>
        </ScrollAnimation>

        <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <ScrollAnimation key={item.title} delay={index * 50}>
              <article className="flex gap-3">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal)]" />
                <div>
                  <h3 className="font-medium text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--ink-soft)]">{item.text}</p>
                </div>
              </article>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
