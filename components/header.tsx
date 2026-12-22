"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, Phone, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { phone } from "@/lib/contact"
import { navigation } from "@/lib/navigation"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setIsMenuOpen(false)
    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b bg-field">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="focus-ring rounded-sm text-lg font-semibold tracking-[-0.01em]">
          Seacom Networks
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="focus-ring rounded-sm py-2 text-ink-soft transition-colors hover:text-ink">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <a
            href={phone.href}
            aria-label={`Call ${phone.display}`}
            className="focus-ring inline-flex h-11 min-w-11 items-center justify-center rounded-md font-medium hover:text-signal"
          >
            <Phone aria-hidden className="size-5 sm:hidden" />
            <span className="hidden sm:inline">{phone.display}</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="focus-ring grid size-11 place-items-center rounded-md lg:hidden"
          >
            {isMenuOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full border-b bg-field pb-4 lg:hidden"
      >
        <ul className="wrap">
          {navigation.map((item) => (
            <li key={item.name} className="border-t first:border-t-0">
              <Link href={item.href} onClick={() => setIsMenuOpen(false)} className="focus-ring block py-3.5 text-lg font-medium">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
