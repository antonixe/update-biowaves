import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { SpeedTest } from "@/components/speed-test"

export const metadata: Metadata = {
  title: "Speed test",
  description: "Check the download speed, upload speed and ping of your connection from this device.",
  alternates: { canonical: "/speed-test" },
}

export default function SpeedTestPage() {
  return (
    <>
      <Header />
      <SpeedTest />
      <Footer />
    </>
  )
}
