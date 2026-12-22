import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ThreeDButton } from "@/components/opensource-ui/three-d-button"

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap min-h-[65vh] py-20 lg:py-28">
        <h1 className="text-[clamp(2rem,4.2vw,3.25rem)]">Page not found</h1>
        <p className="mt-5 max-w-[50ch] text-lg text-ink-soft">
          The address may have changed, or the link may be wrong. Everything we offer is on the home page.
        </p>
        <ThreeDButton asChild className="mt-8">
          <Link href="/">Go to the home page</Link>
        </ThreeDButton>
      </main>
      <Footer />
    </>
  )
}
