import {
  Paintbrush,
  Zap,
  Globe,
  Lock,
  BarChart3,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Paintbrush,
    title: "Drag & Drop Builder",
    description:
      "Visually design every page with an intuitive drag-and-drop editor. No code needed.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Sites built on WEBKNIGHT load in under a second with automatic performance optimization.",
  },
  {
    icon: Globe,
    title: "Custom Domains",
    description:
      "Connect your own domain or use a free webknight.io subdomain to go live instantly.",
  },
  {
    icon: Lock,
    title: "SSL Included",
    description:
      "Every site gets free HTTPS encryption out of the box. Your visitors are always secure.",
  },
  {
    icon: BarChart3,
    title: "Built-in Analytics",
    description:
      "Track visitors, page views, and engagement without third-party tools.",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description:
      "Every template adapts beautifully to any screen size — phone, tablet, or desktop.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Everything you need to build
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Powerful features packed into a simple interface, all for one low price.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-xl p-8 border border-border hover:shadow-lg hover:shadow-accent/5 transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
