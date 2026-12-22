"use client"

import { useState } from "react"
import { KapsabetMap } from "@/components/kapsabet-map"
import { ComboboxFieldInput } from "@/components/opensource-ui/combobox-field-input"
import { ThreeDButton } from "@/components/opensource-ui/three-d-button"
import { phone, whatsappHref } from "@/lib/contact"
import { buildings } from "@/lib/coverage"
import { home, minPrice } from "@/lib/pricing"

export function Hero() {
  const [building, setBuilding] = useState("")
  const [query, setQuery] = useState("")
  const typed = query.trim()
  const matches = buildings.some((name) => name.toLowerCase().includes(typed.toLowerCase()))

  return (
    <section id="home" className="wrap grid gap-x-14 gap-y-12 py-12 lg:grid-cols-2 lg:py-20">
      <div>
        <h1 className="text-[clamp(2.125rem,4.2vw,3.5rem)] leading-[1.05]">
          Reliable internet for Kapsabet homes and businesses.
        </h1>
        <p className="mt-5 max-w-[48ch] text-lg text-ink-soft">
          Fiber plans, CCTV, and intercom installation from a local team you can call. Home internet starts at KES{" "}
          {minPrice(home).toLocaleString("en-US")} a month.
        </p>

        <div className="mt-8 max-w-md">
          <ComboboxFieldInput
            label="Is your building covered?"
            placeholder="Type its name, e.g. Sogam Plaza"
            emptyMessage="Not on our list yet"
            options={buildings}
            value={building}
            onValueChange={setBuilding}
            query={query}
            onQueryChange={setQuery}
          />
          <div className="mt-4 lg:min-h-[7rem]" aria-live="polite">
            {building ? (
              <Answer
                text={`Yes, we cover ${building}. The next step is a site survey.`}
                action="Book a survey on WhatsApp"
                message={`Hello Seacom, I'm at ${building} and I'd like to get connected. When can you survey the site?`}
              />
            ) : typed && !matches ? (
              <Answer
                text={`“${typed}” isn’t on our list yet. Ask us and we’ll check.`}
                action="Ask on WhatsApp"
                message={`Hello Seacom, can you connect ${typed}?`}
              />
            ) : (
              <p className="text-ink-soft">
                Or call{" "}
                <a href={phone.href} className="text-link whitespace-nowrap font-medium text-ink">
                  {phone.display}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>

      <KapsabetMap className="h-72 rounded-lg border sm:h-96 lg:h-full lg:min-h-[26rem]" />
    </section>
  )
}

function Answer({ text, action, message }: { text: string; action: string; message: string }) {
  return (
    <>
      <p className="break-words">{text}</p>
      <ThreeDButton asChild className="mt-3">
        <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
          {action}
        </a>
      </ThreeDButton>
    </>
  )
}
