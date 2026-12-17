"use client"

import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"

const details = [
  { icon: Phone, label: "Phone", value: "0707 019 898", href: "tel:+254707019898" },
  { icon: MessageCircle, label: "WhatsApp", value: "0707 019 898", href: "https://wa.me/254707019898" },
  { icon: Mail, label: "Email", value: "info@seacomnetworks.co.ke", href: "mailto:info@seacomnetworks.co.ke" },
  { icon: MapPin, label: "Office", value: "Eden Plaza, 3rd Floor" },
  { icon: Clock3, label: "Hours", value: "Mon-Fri 8-5, Sat 9-2" },
]

export function Contact() {
  return (
    <section id="contact" className="bg-[var(--field)] py-14 sm:py-16" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <ScrollAnimation>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div>
              <p className="section-label">Contact</p>
              <h2 id="contact-heading" className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
                Ready to connect?
              </h2>
              <p className="mt-3 max-w-md text-base leading-7 text-[var(--ink-soft)]">
                Send your building name and usage.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/254707019898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[var(--service)] px-5 font-medium text-[var(--service-ink)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="tel:+254707019898"
                  className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[color-mix(in_oklch,var(--ink)_14%,transparent)] bg-[var(--paper)] px-5 font-medium text-[var(--ink)]"
                >
                  <Phone className="h-4 w-4 text-[var(--signal)]" />
                  Call
                </a>
              </div>
            </div>

            <dl className="divide-y divide-[color-mix(in_oklch,var(--ink)_10%,transparent)] border-y border-[color-mix(in_oklch,var(--ink)_10%,transparent)]">
              {details.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-3 py-3">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--signal)]" />
                  <dt className="w-24 shrink-0 text-sm text-[var(--ink-soft)]">{label}</dt>
                  <dd className="min-w-0 truncate font-medium text-[var(--ink)]">
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="focus-ring rounded-sm hover:text-[var(--signal)]"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
