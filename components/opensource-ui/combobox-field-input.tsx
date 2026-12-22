"use client"

// Adapted from Opensource UI (https://opensourceui.in/components/combobox-field-input), MIT.
// Changes: site colors, plain string options, reports what was typed so the page
// can answer for entries that are not in the list, and typing clears the last pick.

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type ComboboxFieldInputProps = Readonly<{
  label: string
  placeholder: string
  emptyMessage: string
  options: readonly string[]
  value: string
  onValueChange: (value: string) => void
  query: string
  onQueryChange: (query: string) => void
  className?: string
}>

function filterOptions(options: readonly string[], query: string) {
  const needle = query.trim().toLowerCase()
  return needle ? options.filter((option) => option.toLowerCase().includes(needle)) : options
}

export function ComboboxFieldInput({
  label,
  placeholder,
  emptyMessage,
  options,
  value,
  onValueChange,
  query,
  onQueryChange,
  className,
}: ComboboxFieldInputProps) {
  const fieldId = useId()
  const listboxId = `${fieldId}-listbox`
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [highlighted, setHighlighted] = useState(-1)

  // With a building already picked, reopening shows the whole list again.
  const visible = value ? options : filterOptions(options, query)

  useEffect(() => {
    if (!open) return
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open])

  useEffect(() => {
    if (open && highlighted >= 0) {
      listRef.current?.children[highlighted]?.scrollIntoView({ block: "nearest" })
    }
  }, [open, highlighted])

  const openList = () => {
    setOpen(true)
    setHighlighted(value ? options.indexOf(value) : -1)
  }

  const select = (option: string) => {
    onValueChange(option)
    onQueryChange(option)
    setOpen(false)
  }

  const handleChange = (next: string) => {
    onQueryChange(next)
    // Typing a full name counts as picking it.
    const exact = options.find((option) => option.toLowerCase() === next.trim().toLowerCase())
    onValueChange(exact ?? "")
    setOpen(true)
    setHighlighted(next.trim() && filterOptions(options, next).length > 0 ? 0 : -1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      if (!open) return openList()
      if (visible.length === 0) return
      const step = event.key === "ArrowDown" ? 1 : -1
      const from = highlighted < 0 && step < 0 ? 0 : highlighted
      setHighlighted((from + step + visible.length) % visible.length)
    } else if (event.key === "Enter" && open && visible[highlighted]) {
      event.preventDefault()
      select(visible[highlighted])
    } else if (event.key === "Escape" && open) {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <label htmlFor={fieldId} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={fieldId}
          type="text"
          role="combobox"
          autoComplete="off"
          value={query}
          placeholder={placeholder}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={open && highlighted >= 0 ? `${listboxId}-${highlighted}` : undefined}
          onChange={(event) => handleChange(event.target.value)}
          onClick={() => !open && openList()}
          onBlur={() => setOpen(false)}
          onKeyDown={handleKeyDown}
          className="h-12 w-full rounded-lg border border-line bg-paper pl-3.5 pr-11 text-ink outline-none transition-[border-color] duration-200 placeholder:text-ink-soft focus:border-ink"
        />
        <ChevronDown
          aria-hidden
          className={cn(
            "pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </div>

      <ul
        ref={listRef}
        id={listboxId}
        role="listbox"
        aria-label={label}
        hidden={!open}
        className="absolute z-20 mt-1.5 max-h-60 w-full overflow-auto rounded-lg border bg-paper py-1 shadow-sm"
        onMouseDown={(event) => event.preventDefault()}
      >
        {visible.length === 0 ? (
          <li className="px-3.5 py-2.5 text-ink-soft">{emptyMessage}</li>
        ) : (
          visible.map((option, index) => (
            <li
              key={option}
              id={`${listboxId}-${index}`}
              role="option"
              aria-selected={option === value}
              onMouseEnter={() => setHighlighted(index)}
              onClick={() => select(option)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5",
                index === highlighted && "bg-route",
                option === value && "font-medium",
              )}
            >
              {option}
              {option === value && <Check aria-hidden className="size-4 shrink-0" />}
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
