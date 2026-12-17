"use client"

import { ArrowRight, Camera, PhoneCall, Radio } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"
import { security as products } from "@/lib/pricing"

const icons = { Camera, PhoneCall, Radio } as const

export function Products() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="products" className="bg-[var(--paper)] py-12 sm:py-14" aria-labelledby="products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <ScrollAnimation>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <p className="section-label">Security</p>
            <h2 id="products-heading" className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
              Add-ons we install.
            </h2>
          </div>
        </ScrollAnimation>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(({ name, spec, price, image, imageAlt, icon }, index) => {
            const Icon = icons[icon as keyof typeof icons] ?? Camera
            return (
            <ScrollAnimation key={name} delay={index * 70}>
              <article className="group flex min-h-full flex-col overflow-hidden rounded-lg border border-[color-mix(in_oklch,var(--ink)_12%,transparent)] bg-[var(--field)]">
                <figure className="aspect-[16/9] overflow-hidden bg-[var(--route)]">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                  />
                </figure>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="flex items-center gap-2 font-medium text-[var(--ink)]">
                    <Icon className="h-4 w-4 text-[var(--signal)]" />
                    {name}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--ink-soft)]">{spec}</p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <p className="text-sm text-[var(--ink-soft)]">
                      From <span className="font-medium text-[var(--ink)]">{price}</span>
                    </p>
                    <button
                      onClick={scrollToContact}
                      className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[var(--signal)] hover:text-[var(--ink)]"
                    >
                      Get a quote
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollAnimation>
            )
          })}
        </div>
      </div>
    </section>
  )
}
