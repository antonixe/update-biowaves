"use client"

import { useEffect, useState } from "react"
import { CopyButton } from "@/components/opensource-ui/copy-button"
import { ResourceLinksPanel } from "@/components/opensource-ui/resource-links-panel"
import { ThreeDButton } from "@/components/opensource-ui/three-d-button"
import { email, isOfficeOpen, office, phone, whatsappHref } from "@/lib/contact"

export function Contact() {
  // Worked out in the browser, because the page itself is built ahead of time.
  const [isOpen, setIsOpen] = useState<boolean | null>(null)

  useEffect(() => {
    const update = () => setIsOpen(isOfficeOpen(new Date()))
    update()
    const id = setInterval(update, 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="contact" className="border-t bg-paper py-14 lg:py-20" aria-labelledby="contact-heading">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="contact-heading">Contact us</h2>
          <p className="mt-3 max-w-[40ch] text-ink-soft">Send your building name and what you need.</p>
          <ThreeDButton asChild className="mt-6">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
              Message us on WhatsApp
            </a>
          </ThreeDButton>
        </div>
        <ResourceLinksPanel
          items={[
            {
              name: "Phone",
              value: phone.display,
              href: phone.href,
              action: <CopyButton value={phone.display} label="Copy" />,
            },
            { name: "Email", value: email, href: `mailto:${email}`, action: <CopyButton value={email} label="Copy" /> },
            { name: "Office", value: office.address, href: office.mapHref },
            {
              name: "Hours",
              value: "Monday to Friday 8 to 5, Saturday 9 to 2",
              action: isOpen === null ? null : <span className="text-ink-soft">{isOpen ? "Open now" : "Closed now"}</span>,
            },
          ]}
        />
      </div>
    </section>
  )
}
