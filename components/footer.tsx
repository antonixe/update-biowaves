import Link from "next/link"
import { navigation } from "@/lib/navigation"

export function Footer() {
  return (
    <footer className="border-t py-8 text-sm text-ink-soft">
      <div className="wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
        <p>© 2026 Seacom Networks, Kapsabet</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="focus-ring rounded-sm hover:text-ink">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
