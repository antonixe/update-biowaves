"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, Wifi } from "lucide-react"
import { KapsabetMap } from "@/components/kapsabet-map"
import { home, business, startingPrice } from "@/lib/pricing"

const plans = [
  { label: "Home", price: `${startingPrice(home)} / mo` },
  { label: "Business", price: `${startingPrice(business)} / mo` },
  { label: "CCTV + intercom", price: "Quote on request" },
]

const proof = ["18+ covered points", "Eden Plaza office", "Local install team"]

export function Hero() {
  const scrollToPackages = () => {
    const el = document.getElementById("packages")
    if (el) {
      const pos = el.getBoundingClientRect().top + window.pageYOffset - 88
      window.scrollTo({ top: pos, behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative overflow-hidden bg-[var(--field)] pt-20 lg:pt-24">
      <div className="absolute inset-x-0 top-0 h-1 bg-[var(--service)]" />

      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-5 lg:pb-18">
        <div className="grid min-h-[78svh] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-soft)] opacity-0 animate-fade-up">
              <MapPin className="h-4 w-4 text-[var(--service)]" />
              Eden Plaza, Kapsabet
            </p>

            <h1 className="text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
              <span className="hero-line" style={{ animationDelay: "90ms" }}>
                Reliable internet
              </span>
              <span className="hero-line" style={{ animationDelay: "190ms" }}>
                for Kapsabet homes
              </span>
              <span className="hero-line" style={{ animationDelay: "290ms" }}>
                and businesses.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--ink-soft)] opacity-0 animate-fade-up delay-200">
              Fiber plans, CCTV, and intercom installation from a local team you can call.
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 opacity-0 animate-fade-up delay-300">
              {plans.map((plan) => (
                <div key={plan.label}>
                  <dt className="text-sm text-[var(--ink-soft)]">{plan.label}</dt>
                  <dd className="mt-0.5 font-medium text-[var(--ink)]">{plan.price}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-col gap-3 opacity-0 animate-fade-up delay-400 sm:flex-row sm:items-center">
              <Button
                onClick={scrollToPackages}
                size="lg"
                className="h-12 rounded-md bg-[var(--solid)] px-6 text-base font-medium text-[var(--solid-ink)] hover:bg-[var(--solid-hover)]"
              >
                Compare plans
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <a
                href="https://wa.me/254707019898"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[var(--service)] px-6 text-base font-medium text-[var(--service-ink)]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--ink-soft)] opacity-0 animate-fade-up delay-400">
              <Phone className="h-4 w-4 text-[var(--signal)]" />
              Or call{" "}
              <a href="tel:+254707019898" className="focus-ring whitespace-nowrap rounded-sm font-medium text-[var(--ink)] hover:text-[var(--signal)]">
                0707 019 898
              </a>
            </p>
          </div>

          <aside className="opacity-0 animate-scale-in delay-300">
            <div className="relative h-[340px] overflow-hidden rounded-lg border border-[color-mix(in_oklch,var(--ink)_12%,transparent)] bg-[var(--paper)] shadow-[0_12px_40px_color-mix(in_oklch,var(--ink)_6%,transparent)] sm:h-[420px]">
              <KapsabetMap />
              <div className="absolute bottom-4 left-4 rounded-md bg-[var(--paper)] px-3 py-2 text-sm font-medium text-[var(--ink)] shadow-sm">
                <span className="inline-flex items-center gap-2">
                  <Wifi className="h-4 w-4 text-[var(--signal)]" />
                  Coverage map
                </span>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--ink-soft)]">
              {proof.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--signal)]" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
