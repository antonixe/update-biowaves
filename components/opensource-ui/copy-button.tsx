"use client"

// Adapted from Opensource UI (https://opensourceui.in/components/copy-button), MIT.
// Changes: site colors, and it only says "Copied" when the copy worked.

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

type CopyButtonProps = Readonly<{
  value: string
  label: string
  copiedLabel?: string
  resetMs?: number
  className?: string
}>

const LAYER = "col-start-1 row-start-1 inline-flex items-center gap-2 transition-opacity duration-200"

export function CopyButton({ value, label, copiedLabel = "Copied", resetMs = 1600, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return
    }
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), resetMs)
  }

  return (
    <button type="button" onClick={copy} className={cn("focus-ring grid h-9 items-center rounded-lg bg-paper px-3 text-left text-sm font-medium shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_rgba(0,0,0,0.1),0_2px_3px_rgba(0,0,0,0.08),inset_0_-2px_3px_rgba(0,0,0,0.06)] transition-shadow active:shadow-[0_0_0_1px_rgba(0,0,0,0.08),inset_0_2px_3px_rgba(0,0,0,0.08)]", className)}>
      <span aria-hidden={copied} className={cn(LAYER, copied && "opacity-0")}>
        <Copy className="size-3.5" aria-hidden />
        {label}
      </span>
      <span aria-hidden className={cn(LAYER, !copied && "opacity-0")}>
        <Check className="size-3.5" aria-hidden />
        {copiedLabel}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  )
}
