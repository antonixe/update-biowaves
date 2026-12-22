export const phone = { display: "0707 019 898", href: "tel:+254707019898" }
export const email = "info@seacomnetworks.co.ke"
export const office = {
  address: "Eden Plaza, 3rd Floor, Kapsabet",
  latitude: 0.20387,
  longitude: 35.105,
  mapHref: "https://www.openstreetmap.org/?mlat=0.20387&mlon=35.105#map=17/0.20387/35.105",
}

// Opens a chat with the Seacom desk, with the message already typed.
export function whatsappHref(message?: string): string {
  const base = "https://wa.me/254707019898"
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

// Mon-Fri 8:00-17:00, Sat 9:00-14:00, Kapsabet time. Kenya is UTC+3 all year.
export function isOfficeOpen(now: Date): boolean {
  const local = new Date(now.getTime() + 3 * 60 * 60 * 1000)
  const day = local.getUTCDay()
  const hour = local.getUTCHours()
  if (day === 0) return false
  if (day === 6) return hour >= 9 && hour < 14
  return hour >= 8 && hour < 17
}
