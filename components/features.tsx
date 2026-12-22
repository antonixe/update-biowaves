const steps = [
  { title: "Tell us your building", text: "Send its name and what you use the internet for, by phone or WhatsApp." },
  { title: "Site survey", text: "We check the building and the cable route first." },
  { title: "Installation", text: "We run the cable, set up the router and finish with a speed test." },
]

export function Features() {
  return (
    <section id="features" className="border-t bg-paper py-14 lg:py-20" aria-labelledby="features-heading">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <h2 id="features-heading">How installation works</h2>
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr]">
              <span className="text-ink-soft">{index + 1}.</span>
              <div>
                <h3 className="font-medium">{step.title}</h3>
                <p className="max-w-[56ch] text-ink-soft">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
