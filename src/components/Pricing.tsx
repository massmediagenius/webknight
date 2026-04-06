"use client";

import { Check } from "lucide-react";
import { useState } from "react";

const included = [
  "Unlimited pages",
  "Drag & drop builder",
  "Custom domain support",
  "Free SSL certificate",
  "Mobile responsive templates",
  "Built-in analytics",
  "SEO tools",
  "24/7 email support",
];

export default function Pricing() {
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="pricing" className="py-24 px-6 bg-card">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-muted text-lg">
            One plan. Everything included. No hidden fees.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-10 shadow-lg shadow-accent/5">
          <div className="text-center mb-8">
            <div className="text-sm font-medium text-accent mb-2 uppercase tracking-wide">
              Pro Plan
            </div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-5xl font-bold">$10</span>
              <span className="text-muted text-lg">/month</span>
            </div>
            <p className="text-muted text-sm mt-2">Cancel anytime. No contracts.</p>
          </div>

          <ul className="space-y-3 mb-10">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSubscribe}
            disabled={loading}
            className="w-full bg-accent text-white font-medium py-3.5 rounded-full hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
          >
            {loading ? "Redirecting..." : "Start Building Today"}
          </button>

          <p className="text-center text-xs text-muted mt-4">
            Secure payment via Stripe. Cancel in one click.
          </p>
        </div>
      </div>
    </section>
  );
}
