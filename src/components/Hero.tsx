import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full">
          Build websites in minutes, not days
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Your website,
          <br />
          <span className="text-accent">built effortlessly.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          WEBKNIGHT gives you everything you need to create stunning, professional
          websites — no coding required. Drag, drop, publish.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="bg-accent text-white font-medium px-8 py-3.5 rounded-full hover:bg-accent-dark transition-colors flex items-center gap-2 text-base"
          >
            Start Building — $10/mo
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#how-it-works"
            className="text-muted font-medium px-8 py-3.5 rounded-full border border-border hover:border-foreground/20 transition-colors text-base"
          >
            See How It Works
          </a>
        </div>

        {/* Browser mockup */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="rounded-xl border border-border shadow-2xl shadow-accent/5 overflow-hidden">
            <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 mx-4">
                <div className="bg-white rounded-md border border-border px-3 py-1 text-xs text-muted text-center">
                  yoursite.webknight.io
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent/5 via-white to-accent-light/5 p-12 md:p-20">
              <div className="space-y-4">
                <div className="h-4 w-32 bg-accent/20 rounded" />
                <div className="h-8 w-64 bg-accent/15 rounded" />
                <div className="h-3 w-48 bg-accent/10 rounded" />
                <div className="mt-6 flex gap-3">
                  <div className="h-10 w-28 bg-accent/25 rounded-lg" />
                  <div className="h-10 w-28 bg-accent/10 rounded-lg" />
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="h-24 bg-accent/10 rounded-lg" />
                  <div className="h-24 bg-accent/10 rounded-lg" />
                  <div className="h-24 bg-accent/10 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
