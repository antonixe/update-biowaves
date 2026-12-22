"use client"

import { useEffect } from "react"
import { ThreeDButton } from "@/components/opensource-ui/three-d-button"
import { phone } from "@/lib/contact"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="wrap min-h-screen py-20 lg:py-28">
      <h1 className="text-[clamp(2rem,4.2vw,3.25rem)]">This page didn’t load.</h1>
      <p className="mt-5 max-w-[50ch] text-lg text-ink-soft">
        Try again. If it keeps happening, call us on{" "}
        <a href={phone.href} className="text-link whitespace-nowrap font-medium text-ink">
          {phone.display}
        </a>{" "}
        and we’ll help you directly.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ThreeDButton onClick={reset}>Try again</ThreeDButton>
        <ThreeDButton asChild variant="soft">
          <a href="/">Go to the home page</a>
        </ThreeDButton>
      </div>
    </main>
  )
}
