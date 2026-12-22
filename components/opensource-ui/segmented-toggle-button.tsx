"use client"

// Adapted from Opensource UI (https://opensourceui.in/components/segmented-toggle-button), MIT.
// Changes: site colors, controlled value, arrow-key support.

import { useRef, type KeyboardEvent } from "react"
import { cn } from "@/lib/utils"

type SegmentedToggleButtonProps = Readonly<{
  options: readonly { value: string; label: string }[]
  value: string
  onValueChange: (value: string) => void
  label: string
  controls: string
  className?: string
}>

export function SegmentedToggleButton({
  options,
  value,
  onValueChange,
  label,
  controls,
  className,
}: SegmentedToggleButtonProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const active = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  )

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (active + step + options.length) % options.length
    onValueChange(options[next].value)
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn("relative inline-grid w-fit gap-1 rounded-xl bg-route p-1 text-sm font-medium select-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.08),inset_0_2px_4px_rgba(0,0,0,0.05)]", className)}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-1 left-1 top-1 rounded-lg bg-paper shadow-[0_2px_4px_rgba(0,0,0,0.15),0_1px_1px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: `calc((100% - 0.5rem - ${(options.length - 1) * 0.25}rem) / ${options.length})`,
          transform: `translateX(calc(${active * 100}% + ${active * 0.25}rem))`,
        }}
      />
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={active === index}
          aria-controls={controls}
          tabIndex={active === index ? 0 : -1}
          onClick={() => onValueChange(option.value)}
          className={cn(
            "focus-ring relative z-10 min-h-10 rounded-lg px-5 text-center transition-colors duration-300",
            active === index ? "text-ink" : "text-ink-soft hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
