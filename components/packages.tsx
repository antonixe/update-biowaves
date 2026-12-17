"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Landmark } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"
import { home as homePackages, business as businessPackages } from "@/lib/pricing"

export function Packages() {
  const [activeTab, setActiveTab] = useState<"home" | "business">("home")
  const packages = activeTab === "home" ? homePackages : businessPackages

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="packages" className="section bg-[var(--route)]" aria-labelledby="packages-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <ScrollAnimation>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="section-label">Monthly plans</p>
              <h2 id="packages-heading" className="section-title mt-3">Pick a speed.</h2>
            </div>
            <div className="inline-grid w-fit grid-cols-2 rounded-md border border-[color-mix(in_oklch,var(--ink)_16%,transparent)] bg-[var(--paper)] p-1">
              {[
                { id: "home", label: "Home", icon: Home },
                { id: "business", label: "Business", icon: Landmark },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as "home" | "business")}
                  className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded px-4 text-sm font-medium ${
                    activeTab === tab.id ? "bg-[var(--solid)] text-[var(--solid-ink)]" : "text-[var(--ink)] hover:bg-[var(--route)]"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={80}>
          <div className="mt-8 overflow-hidden rounded-lg border border-[color-mix(in_oklch,var(--ink)_14%,transparent)] bg-[var(--paper)]">
            {packages.map(({ name, speed, price, fit }, index) => (
              <button
                key={name}
                onClick={scrollToContact}
                className={`focus-ring grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-[color-mix(in_oklch,var(--ink)_12%,transparent)] p-4 text-left last:border-b-0 sm:grid-cols-[1.1fr_0.8fr_1fr_auto] sm:gap-4 sm:p-5 ${
                  index === 3 || (activeTab === "business" && index === 1) ? "bg-[var(--service-soft)]" : "bg-[var(--paper)]"
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-xl font-semibold text-[var(--ink)] sm:text-2xl">{name}</span>
                  <span className="mt-1 block text-sm leading-5 text-[var(--ink-soft)]">Typical fit: {fit}</span>
                </span>
                <span className="whitespace-nowrap text-right font-mono text-sm font-medium tracking-[0.02em] text-[var(--signal)] sm:text-left">{speed}</span>
                <span className="text-lg font-semibold text-[var(--ink)] sm:text-xl">{price}<span className="ml-1 text-xs font-semibold text-[var(--ink-soft)]">/ mo</span></span>
                <span className="inline-flex items-center justify-self-end gap-2 font-medium text-[var(--ink)]">
                  Connect
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={140}>
          <div className="mt-6 flex flex-col gap-4 rounded-lg border border-[color-mix(in_oklch,var(--ink)_12%,transparent)] bg-[var(--paper)] p-5 text-[var(--ink)] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-medium">Unlimited data. Local support. Site survey available.</p>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">Prices are monthly. The survey confirms availability, installation, and equipment details.</p>
            </div>
            <Button onClick={scrollToContact} className="h-11 rounded-md bg-[var(--service)] font-medium text-[var(--service-ink)] hover:brightness-105">
              Request install
            </Button>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
