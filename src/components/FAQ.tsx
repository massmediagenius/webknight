"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do I need any coding experience?",
    a: "Not at all. WEBKNIGHT is designed for everyone. Our drag-and-drop builder makes it easy to create professional websites without writing a single line of code.",
  },
  {
    q: "Can I use my own domain name?",
    a: "Yes! You can connect any custom domain you own, or use a free yoursite.webknight.io subdomain.",
  },
  {
    q: "What happens if I cancel?",
    a: "You can cancel anytime with one click. Your site stays live until the end of your billing period. No cancellation fees.",
  },
  {
    q: "Is there a free trial?",
    a: "At $2.99/month, we keep the price low instead of offering trials. You can cancel anytime if it's not for you.",
  },
  {
    q: "Can I build more than one website?",
    a: "Each subscription covers one website. Need more? Just add another plan — they're independent.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Questions? Answers.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-card/50 transition-colors"
              >
                <span className="font-medium pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted shrink-0 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4 text-muted leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
