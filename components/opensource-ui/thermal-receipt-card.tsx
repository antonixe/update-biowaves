// Adapted from Opensource UI (https://opensourceui.in/components/thermal-receipt), MIT.
// Changes: readable type sizes, free-form rows, no tax lines or placeholder QR code.

import { cn } from "@/lib/utils"

type ReceiptRow = Readonly<{ name: string; value: string }>

type ThermalReceiptCardProps = Readonly<{
  storeName: string
  storeAddress: string
  rows: readonly ReceiptRow[]
  totalLabel: string
  total: string
  footer: string
  className?: string
}>

const PAPER = "#faf8f2"

function TornEdge({ side }: { side: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 h-2", side === "top" ? "-top-2" : "-bottom-2")}
      style={{
        backgroundImage: `radial-gradient(circle at 8px ${side === "top" ? "0" : "8px"}, transparent 6px, ${PAPER} 6.5px)`,
        backgroundSize: "16px 8px",
        backgroundRepeat: "repeat-x",
      }}
    />
  )
}

export function ThermalReceiptCard({
  storeName,
  storeAddress,
  rows,
  totalLabel,
  total,
  footer,
  className,
}: ThermalReceiptCardProps) {
  return (
    <div className={cn("font-mono text-neutral-800 drop-shadow-[0_2px_4px_rgba(0,0,0,0.14)]", className)}>
      <div className="relative px-5 py-6" style={{ background: PAPER }}>
        <TornEdge side="top" />
        <div className="text-center">
          <p className="font-bold">{storeName}</p>
          <p className="mt-0.5 text-xs text-neutral-600">{storeAddress}</p>
        </div>

        <dl className="my-4 space-y-1.5 border-y border-dashed border-neutral-300 py-4 text-sm">
          {rows.map((row) => (
            <div key={row.name} className="flex justify-between gap-4">
              <dt className="text-neutral-600">{row.name}</dt>
              <dd className="text-right">{row.value}</dd>
            </div>
          ))}
        </dl>

        <p className="flex items-baseline justify-between gap-4 font-bold">
          <span className="text-sm">{totalLabel}</span>
          <span className="text-xl">{total}</span>
        </p>
        <p className="mt-4 text-xs leading-relaxed text-neutral-600">{footer}</p>
        <TornEdge side="bottom" />
      </div>
    </div>
  )
}
