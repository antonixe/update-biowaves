import { MapPin } from "lucide-react"
import { office } from "@/lib/contact"
import { cn } from "@/lib/utils"

const ZOOM = 15
const TILE = 256

// Office position in tile units (standard web-map projection).
const scale = 2 ** ZOOM
const latitude = (office.latitude * Math.PI) / 180
const officeX = ((office.longitude + 180) / 360) * scale
const officeY = ((1 - Math.asinh(Math.tan(latitude)) / Math.PI) / 2) * scale

// Three tiles each way around the office, which fills the box on every screen.
const tiles = [-1, 0, 1].flatMap((row) =>
  [-1, 0, 1].map((column) => ({ x: Math.floor(officeX) + column, y: Math.floor(officeY) + row })),
)

export function KapsabetMap({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-route", className)}>
      <div className="absolute inset-0 dark:brightness-[0.7]">
        {tiles.map((tile) => (
          <img
            key={`${tile.x}-${tile.y}`}
            src={`https://tile.openstreetmap.org/${ZOOM}/${tile.x}/${tile.y}.png`}
            alt=""
            width={TILE}
            height={TILE}
            className="absolute max-w-none"
            style={{
              left: `calc(50% + ${Math.round((tile.x - officeX) * TILE)}px)`,
              top: `calc(50% + ${Math.round((tile.y - officeY) * TILE)}px)`,
            }}
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ))}
      </div>

      <div className="absolute bottom-1/2 left-1/2 flex -translate-x-1/2 flex-col items-center">
        <span className="whitespace-nowrap rounded-md bg-paper px-2.5 py-1 text-sm font-medium text-ink shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
          Our office, Eden Plaza
        </span>
        <MapPin aria-hidden className="mt-1 size-8 fill-service text-service-ink" strokeWidth={1.5} />
      </div>

      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 right-0 bg-paper px-2 py-0.5 text-xs text-ink-soft hover:text-ink"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  )
}
