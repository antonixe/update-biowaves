import { whatsappHref } from "@/lib/contact"
import { security } from "@/lib/pricing"

export function Products() {
  return (
    <section id="products" className="py-14 lg:py-20" aria-labelledby="products-heading">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="products-heading">CCTV and intercoms</h2>
          <p className="mt-3 max-w-[40ch] text-ink-soft">
            We supply and install these in Kapsabet. Tell us the building and we’ll send a quote.
          </p>
        </div>
        <ul className="divide-y border-y">
          {security.map(({ name, spec, price, image, imageAlt }) => (
            <li key={name} className="grid grid-cols-[6.5rem_1fr] items-center gap-x-5 py-5 sm:grid-cols-[11rem_1fr_auto] sm:gap-x-7">
              <img src={image} alt={imageAlt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-md object-cover" />
              <div>
                <h3 className="text-lg font-medium">{name}</h3>
                <p className="text-ink-soft">{spec}</p>
              </div>
              <div className="col-start-2 mt-2 flex flex-wrap items-baseline gap-x-4 sm:col-start-3 sm:mt-0 sm:block sm:text-right">
                <p className="whitespace-nowrap">
                  From <span className="font-medium">{price}</span>
                </p>
                <a
                  href={whatsappHref(`Hello Seacom, I'd like a quote for ${name}. My building is: `)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get a quote for ${name} on WhatsApp`}
                  className="text-link font-medium text-signal"
                >
                  Get a quote
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
