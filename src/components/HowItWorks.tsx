const steps = [
  {
    number: "01",
    title: "Pick a template",
    description:
      "Choose from dozens of professionally designed templates for any industry or style.",
  },
  {
    number: "02",
    title: "Customize everything",
    description:
      "Use the drag-and-drop editor to change colors, fonts, images, and layout — make it yours.",
  },
  {
    number: "03",
    title: "Publish & go live",
    description:
      "Hit publish and your site is live in seconds. Connect a custom domain or use ours.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Three steps. That&apos;s it.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Go from idea to live website in minutes, not weeks.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-6 md:gap-8 items-start">
              <div className="shrink-0 w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center text-lg font-bold">
                {step.number}
              </div>
              <div className="pt-2">
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted leading-relaxed max-w-lg">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
