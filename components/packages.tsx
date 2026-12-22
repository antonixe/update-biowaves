"use client"

import { useState } from "react"
import { SegmentedToggleButton } from "@/components/opensource-ui/segmented-toggle-button"
import { ThermalReceiptCard } from "@/components/opensource-ui/thermal-receipt-card"
import { ThreeDButton } from "@/components/opensource-ui/three-d-button"
import { whatsappHref } from "@/lib/contact"
import { home, business } from "@/lib/pricing"
import { cn } from "@/lib/utils"

const tiers = {
  home: { label: "Home", plans: home },
  business: { label: "Business", plans: business },
}
type Tier = keyof typeof tiers

const tierOptions = [
  { value: "home", label: "Home" },
  { value: "business", label: "Business" },
]

export function Packages() {
  const [tier, setTier] = useState<Tier>("home")
  const [picked, setPicked] = useState<Record<Tier, number>>({ home: 0, business: 0 })
  const { label, plans } = tiers[tier]
  const plan = plans[picked[tier]] ?? plans[0]

  return (
    <section id="packages" className="border-t bg-paper py-14 lg:py-20" aria-labelledby="packages-heading">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h2 id="packages-heading">Internet plans</h2>
            <p className="mt-2 text-ink-soft">Monthly prices. Data is unlimited on every plan.</p>
          </div>
          <SegmentedToggleButton
            label="Plan type"
            controls="plan-list"
            options={tierOptions}
            value={tier}
            onValueChange={(value) => setTier(value as Tier)}
          />
        </div>

        <div className="mt-8 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_19rem]">
          <div id="plan-list" role="tabpanel" aria-label={`${label} plans`}>
            <fieldset className="border-t">
              <legend className="sr-only">{label} plans</legend>
              {plans.map(({ name, speed, price, fit }, index) => {
                const checked = plan.name === name
                return (
                  <label
                    key={name}
                    className={cn(
                      "grid cursor-pointer grid-cols-[1.25rem_1fr_auto] items-center gap-x-4 border-b px-2 py-4 transition-colors sm:grid-cols-[1.25rem_1.6fr_0.7fr_auto] sm:px-3",
                      "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal",
                      checked ? "bg-route" : "hover:bg-field",
                    )}
                  >
                    <input
                      type="radio"
                      name={`plan-${tier}`}
                      value={name}
                      checked={checked}
                      onChange={() => setPicked((current) => ({ ...current, [tier]: index }))}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={cn("size-5 rounded-full border-ink", checked ? "border-[6px]" : "border opacity-50")}
                    />
                    <span>
                      <span className="block font-medium">
                        {name}
                        <span className="sm:hidden">, {speed}</span>
                      </span>
                      <span className="block text-sm text-ink-soft">{fit}</span>
                    </span>
                    <span className="hidden sm:block">{speed}</span>
                    <span className="whitespace-nowrap text-right font-medium">{price}</span>
                  </label>
                )
              })}
            </fieldset>
          </div>

          <div className="mx-auto w-full max-w-xs pt-2">
            <ThermalReceiptCard
              storeName="Seacom Networks"
              storeAddress="Eden Plaza, 3rd Floor, Kapsabet"
              rows={[
                { name: "Plan", value: `${label} ${plan.name}` },
                { name: "Speed", value: plan.speed },
                { name: "Data", value: "Unlimited" },
                { name: "Installation", value: "After survey" },
              ]}
              totalLabel="Per month"
              total={plan.price}
              footer="A site survey confirms availability, installation and equipment."
            />
            <ThreeDButton asChild className="mt-7 w-full">
              <a
                href={whatsappHref(
                  `Hello Seacom, I'd like the ${label} ${plan.name} plan (${plan.speed}, ${plan.price} a month). My building is: `,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Order {plan.name} on WhatsApp
              </a>
            </ThreeDButton>
          </div>
        </div>
      </div>
    </section>
  )
}
