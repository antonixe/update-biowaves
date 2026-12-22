// Adapted from Opensource UI (https://opensourceui.in/components/resource-links-panel), MIT.
// Changes: site colors, label and value rows with an optional action, no logos.

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export type ResourceLinkItem = Readonly<{
  name: string
  value: ReactNode
  href?: string
  action?: ReactNode
}>

export function ResourceLinksPanel({ items, className }: { items: readonly ResourceLinkItem[]; className?: string }) {
  return (
    <dl className={cn("divide-y border-y", className)}>
      {items.map(({ name, value, href, action }) => (
        <div key={name} className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-1 py-2.5">
          <dt className="w-20 shrink-0 text-ink-soft">{name}</dt>
          <dd className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-2">
            {href ? (
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="focus-ring min-w-0 break-words rounded-sm font-medium underline-offset-4 hover:underline"
              >
                {value}
              </a>
            ) : (
              <span className="font-medium">{value}</span>
            )}
            {action}
          </dd>
        </div>
      ))}
    </dl>
  )
}
