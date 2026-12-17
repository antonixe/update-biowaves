"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowUp, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react"

// Footer nav drawn as stations on a fiber route, like a transit map.
const stations = [
  { name: "Home", href: "#home" },
  { name: "Install", href: "#features" },
  { name: "Plans", href: "#packages" },
  { name: "Security", href: "#products" },
  { name: "Coverage", href: "#coverage" },
  { name: "Contact", href: "#contact" },
  { name: "Speed test", href: "/speed-test" },
]

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with the desk",
    href: "https://wa.me/254707019898",
    external: true,
  },
  { icon: Phone, label: "Call", value: "0707 019 898", href: "tel:+254707019898" },
  { icon: Mail, label: "Email", value: "Write to the team", href: "mailto:info@seacomnetworks.co.ke" },
]

function useNairobiTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Nairobi" }).format(new Date())
    setTime(format())
    const id = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function Footer() {
  const time = useNairobiTime()
  const wordmarkRef = useRef<HTMLDivElement>(null)

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })
  const scrollToSection = (href: string) =>
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" })

  // Moves the spotlight that lights up the wordmark under the cursor.
  const moveSpotlight = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`)
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`)
  }

  return (
    <footer className="overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
      {/* Call to action with hover cards */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-5 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-end">
          <div>
            <p className="section-label">End of the line</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Get your building
              <br />
              on the route.
            </h2>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="focus-ring group relative flex h-full flex-col justify-between gap-3 overflow-hidden rounded-lg border sm:gap-6 border-[color-mix(in_oklch,var(--ink)_12%,transparent)] bg-[var(--field)] p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--service)]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--service-soft)] transition-transform duration-300 ease-out group-hover:scale-y-100"
                  />
                  <span className="relative flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[var(--signal)]" />
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-soft)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" />
                  </span>
                  <span className="relative">
                    <span className="block text-sm text-[var(--ink-soft)]">{label}</span>
                    <span className="mt-0.5 block truncate font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Fiber route navigation */}
      <nav aria-label="Footer" className="mx-auto max-w-7xl px-4 pb-14 sm:px-5">
        <div className="relative">
          <svg aria-hidden className="absolute left-0 top-[7px] h-[2px] w-full overflow-visible" preserveAspectRatio="none">
            <line x1="0" y1="1" x2="100%" y2="1" stroke="var(--line)" strokeWidth="2" />
            <line x1="0" y1="1" x2="100%" y2="1" stroke="var(--signal)" strokeWidth="2" className="route-stroke" />
          </svg>
          <ol className="relative flex justify-between gap-2">
            {stations.map((station, index) => {
              const isPage = station.href.startsWith("/")
              const content = (
                <>
                  <span className="relative grid h-4 w-4 place-items-center">
                    <span className="absolute inset-0 rounded-full bg-[var(--signal-live)] opacity-0 transition-opacity duration-300 group-hover:opacity-60 group-hover:[animation:signal-glow_1.6s_ease-in-out_infinite]" />
                    <span
                      className={`relative h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
                        index === stations.length - 1
                          ? "border-[var(--service)] bg-[var(--service)]"
                          : "border-[var(--signal)] bg-[var(--paper)] group-hover:bg-[var(--signal)]"
                      }`}
                    />
                  </span>
                  <span className="mt-3 text-xs text-[var(--ink-soft)] transition-colors group-hover:text-[var(--ink)] sm:text-sm">
                    {station.name}
                  </span>
                </>
              )
              const className = "focus-ring group flex flex-col items-center rounded-sm text-center first:items-start"
              return (
                <li key={station.name} className="flex first:justify-start last:justify-end">
                  {isPage ? (
                    <Link href={station.href} className={className}>
                      {content}
                    </Link>
                  ) : (
                    <button onClick={() => scrollToSection(station.href)} className={className}>
                      {content}
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </nav>

      {/* Deep band with status and oversized wordmark */}
      <div className="bg-[var(--night)] text-[var(--solid-ink)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pt-8 text-sm text-[var(--solid-soft-ink)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--signal-live)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--signal-live)]" />
              </span>
              Network online
            </span>
            <span>Eden Plaza, 3rd Floor, Kapsabet</span>
            <span>Mon-Fri 8-5, Sat 9-2</span>
            {time && <span className="font-mono text-xs">Kapsabet {time} EAT</span>}
          </div>
          <button
            onClick={scrollToTop}
            className="focus-ring inline-flex w-fit items-center gap-1.5 rounded-sm hover:text-[var(--solid-ink)]"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={wordmarkRef}
          onPointerMove={moveSpotlight}
          className="group relative mx-auto max-w-7xl select-none px-4 pt-6 sm:px-5"
          style={{ ["--spot-x" as string]: "50%", ["--spot-y" as string]: "50%" }}
          aria-hidden
        >
          <p className="translate-y-[18%] text-center text-[clamp(4.5rem,21vw,19rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-[color-mix(in_oklch,var(--solid-ink)_10%,transparent)]">
            seacom
          </p>
          <p
            className="pointer-events-none absolute inset-x-4 bottom-0 top-6 translate-y-[18%] text-center text-[clamp(4.5rem,21vw,19rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-[var(--signal-live)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:inset-x-5"
            style={{
              maskImage: "radial-gradient(220px circle at var(--spot-x) var(--spot-y), black, transparent 70%)",
              WebkitMaskImage: "radial-gradient(220px circle at var(--spot-x) var(--spot-y), black, transparent 70%)",
            }}
          >
            seacom
          </p>
        </div>

        <div className="relative border-t border-[color-mix(in_oklch,var(--solid-ink)_10%,transparent)] bg-[var(--night)]">
          <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-[var(--solid-soft-ink)] sm:px-5">
            © 2026 Seacom Networks · Fiber, CCTV and intercom for Kapsabet
          </p>
        </div>
      </div>
    </footer>
  )
}
