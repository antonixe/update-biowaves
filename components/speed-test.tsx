"use client"

import { useEffect, useRef, useState } from "react"
import { ThreeDButton } from "@/components/opensource-ui/three-d-button"
import { cn } from "@/lib/utils"

type Stage = "ready" | "ping" | "download" | "upload" | "complete" | "error"

type Result = {
  date: string
  download: number
  upload: number
  ping: number
  jitter: number
}

const DOWNLOAD_URL = "https://speed.cloudflare.com/__down"
const UPLOAD_URL = "https://speed.cloudflare.com/__up"
const TEST_SECONDS = 6

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2
}

function formatMbps(value: number | null) {
  return value === null ? "—" : value.toFixed(value >= 100 ? 0 : 1)
}

function formatMs(value: number | null) {
  return value === null ? "—" : Math.round(value).toString()
}

export function SpeedTest() {
  const [stage, setStage] = useState<Stage>("ready")
  const [download, setDownload] = useState<number | null>(null)
  const [upload, setUpload] = useState<number | null>(null)
  const [ping, setPing] = useState<number | null>(null)
  const [jitter, setJitter] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState("Takes about 15 seconds.")
  const [history, setHistory] = useState<Result[]>([])
  const [cellular, setCellular] = useState(false)
  const controllerRef = useRef<AbortController | null>(null)
  const uploadRef = useRef<XMLHttpRequest | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("seacom-speed-test-history")
      if (saved) setHistory(JSON.parse(saved))
    } catch {
      // Local results are an optional convenience.
    }

    const connection = (navigator as Navigator & { connection?: { type?: string } }).connection
    setCellular(connection?.type === "cellular")
  }, [])

  const busy = stage !== "ready" && stage !== "complete" && stage !== "error"

  function saveHistory(result: Result) {
    setHistory((current) => {
      const next = [result, ...current].slice(0, 5)
      window.localStorage.setItem("seacom-speed-test-history", JSON.stringify(next))
      return next
    })
  }

  async function testPing(signal: AbortSignal) {
    setStage("ping")
    setMessage("Checking ping…")
    const measurements: number[] = []
    for (let index = 0; index < 6; index += 1) {
      const started = performance.now()
      await fetch(`${DOWNLOAD_URL}?bytes=0&cache=${Math.random()}`, { cache: "no-store", signal })
      measurements.push(performance.now() - started)
      setProgress(((index + 1) / 6) * 10)
    }
    const value = median(measurements)
    const variation = measurements.slice(1).map((measurement, index) => Math.abs(measurement - measurements[index]))
    setPing(value)
    setJitter(variation.length ? median(variation) : 0)
    return { ping: value, jitter: variation.length ? median(variation) : 0 }
  }

  async function testDownload(signal: AbortSignal) {
    setStage("download")
    setMessage("Measuring download…")
    const started = performance.now()
    const endsAt = started + TEST_SECONDS * 1000
    let transferred = 0

    const run = async () => {
      while (performance.now() < endsAt && !signal.aborted) {
        const response = await fetch(`${DOWNLOAD_URL}?bytes=25000000&cache=${Math.random()}`, { cache: "no-store", signal })
        const reader = response.body?.getReader()
        if (!reader) continue
        while (!signal.aborted && performance.now() < endsAt) {
          const { done, value } = await reader.read()
          if (done) break
          transferred += value.byteLength
          const elapsed = performance.now() - started
          setDownload((transferred * 8) / Math.max(elapsed, 1) / 1000)
          setProgress(10 + Math.min(elapsed / (TEST_SECONDS * 1000), 1) * 45)
        }
        await reader.cancel().catch(() => undefined)
      }
    }

    await Promise.all([run(), run()])
    const value = (transferred * 8) / Math.max(performance.now() - started, 1) / 1000
    setDownload(value)
    return value
  }

  function testUpload(signal: AbortSignal) {
    setStage("upload")
    setMessage("Measuring upload…")
    const started = performance.now()
    const endsAt = started + TEST_SECONDS * 1000
    let transferred = 0
    const payload = new Blob([new Uint8Array(1024 * 1024)])

    return new Promise<number>((resolve, reject) => {
      const send = () => {
        if (signal.aborted) return reject(new DOMException("Cancelled", "AbortError"))
        if (performance.now() >= endsAt) {
          const value = (transferred * 8) / Math.max(performance.now() - started, 1) / 1000
          setUpload(value)
          return resolve(value)
        }

        const request = new XMLHttpRequest()
        uploadRef.current = request
        request.open("POST", `${UPLOAD_URL}?cache=${Math.random()}`)
        request.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const current = transferred + event.loaded
            const elapsed = performance.now() - started
            setUpload((current * 8) / Math.max(elapsed, 1) / 1000)
            setProgress(55 + Math.min(elapsed / (TEST_SECONDS * 1000), 1) * 45)
          }
        }
        request.onload = () => {
          transferred += payload.size
          send()
        }
        request.onerror = () => reject(new Error("Upload test could not reach the benchmark server."))
        request.send(payload)
      }
      signal.addEventListener("abort", () => uploadRef.current?.abort(), { once: true })
      send()
    })
  }

  async function startTest() {
    const controller = new AbortController()
    controllerRef.current = controller
    setDownload(null)
    setUpload(null)
    setPing(null)
    setJitter(null)
    setProgress(0)

    try {
      const latency = await testPing(controller.signal)
      const down = await testDownload(controller.signal)
      const up = await testUpload(controller.signal)
      setProgress(100)
      setStage("complete")
      setMessage("Done.")
      saveHistory({ date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }), download: down, upload: up, ...latency })
    } catch (error) {
      if ((error as DOMException).name === "AbortError") {
        setStage("ready")
        setMessage("Test stopped.")
      } else {
        setStage("error")
        setMessage("The test couldn’t finish. Check your connection and try again.")
      }
    } finally {
      controllerRef.current = null
      uploadRef.current = null
    }
  }

  function stopTest() {
    controllerRef.current?.abort()
  }

  function clearHistory() {
    window.localStorage.removeItem("seacom-speed-test-history")
    setHistory([])
  }

  return (
    <main className="wrap py-14 lg:py-20">
      <h1 className="text-[clamp(2rem,4.2vw,3.25rem)]">Speed test</h1>
      <p className="mt-4 max-w-[56ch] text-lg text-ink-soft">
        Check what this device is getting right now. For the clearest result, pause any downloads and use a cable instead
        of Wi-Fi if you can.
      </p>

      <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.5fr_1.5fr_1fr_1fr] lg:items-end">
        <Reading label="Download" value={formatMbps(download)} unit="Mbps" active={stage === "download"} large />
        <Reading label="Upload" value={formatMbps(upload)} unit="Mbps" active={stage === "upload"} large />
        <Reading label="Ping" value={formatMs(ping)} unit="ms" active={stage === "ping"} />
        <Reading label="Jitter" value={formatMs(jitter)} unit="ms" active={stage === "ping"} />
      </dl>

      <div
        role="progressbar"
        aria-label="Test progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="mt-8 h-2 overflow-hidden rounded-full bg-route"
      >
        <div className="h-full bg-service transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <ThreeDButton onClick={busy ? stopTest : startTest} variant={busy ? "soft" : "solid"}>
          {busy ? "Stop" : stage === "ready" ? "Start the test" : "Test again"}
        </ThreeDButton>
        <p role="status">{message}</p>
      </div>
      {cellular && (
        <p className="mt-4 font-medium">You seem to be on mobile data. This test can use a lot of it.</p>
      )}

      {history.length > 0 && (
        <section className="mt-16 max-w-2xl" aria-labelledby="history-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="history-heading" className="text-2xl">
              Your last results
            </h2>
            <button type="button" onClick={clearHistory} className="text-link">
              Clear
            </button>
          </div>
          <table className="mt-4 w-full text-left tabular-nums">
            <thead className="text-sm text-ink-soft">
              <tr>
                <th scope="col" className="py-2 font-normal">Date</th>
                <th scope="col" className="py-2 text-right font-normal">Down, Mbps</th>
                <th scope="col" className="py-2 text-right font-normal">Up, Mbps</th>
                <th scope="col" className="py-2 text-right font-normal">Ping, ms</th>
              </tr>
            </thead>
            <tbody>
              {history.map((result, index) => (
                <tr key={`${result.date}-${index}`} className="border-t">
                  <td className="py-2.5">{result.date}</td>
                  <td className="py-2.5 text-right font-semibold">{result.download.toFixed(1)}</td>
                  <td className="py-2.5 text-right">{result.upload.toFixed(1)}</td>
                  <td className="py-2.5 text-right">{Math.round(result.ping)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <p className="mt-16 max-w-[60ch] text-sm text-ink-soft">
        The test sends and receives data through Cloudflare’s speed-test service. Results are saved only in this browser.
      </p>
    </main>
  )
}

function Reading({
  label,
  value,
  unit,
  active,
  large = false,
}: {
  label: string
  value: string
  unit: string
  active: boolean
  large?: boolean
}) {
  return (
    <div>
      <dt className={cn("transition-colors", active ? "font-medium text-signal" : "text-ink-soft")}>{label}</dt>
      <dd
        className={cn(
          "font-semibold tabular-nums leading-none tracking-tight",
          large ? "text-[clamp(2.5rem,6vw,4rem)]" : "text-4xl lg:pb-1.5",
          value === "—" && "text-line",
        )}
      >
        {value}
        <span className="ml-1.5 text-base font-normal tracking-normal text-ink-soft">{unit}</span>
      </dd>
    </div>
  )
}
