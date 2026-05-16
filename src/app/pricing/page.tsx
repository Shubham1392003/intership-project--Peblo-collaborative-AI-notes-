"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight, Sparkles, Zap, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    icon: Sparkles,
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "For individuals who want to think more clearly.",
    cta: "Get Started Free",
    ctaHref: "/signup",
    highlighted: false,
    features: [
      "Up to 50 notes",
      "AI summaries (10/month)",
      "Public note sharing",
      "Basic tag organization",
      "Markdown export",
      "Mobile access",
    ],
    missing: ["Unlimited AI generations", "Team collaboration", "Priority processing"],
  },
  {
    name: "Pro",
    icon: Zap,
    monthlyPrice: 12,
    yearlyPrice: 9,
    description: "For serious writers and knowledge workers.",
    cta: "Start Pro Trial",
    ctaHref: "/signup?plan=pro",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Unlimited notes",
      "Unlimited AI generations",
      "Advanced writing improvements",
      "Smart tag & category system",
      "Priority AI processing",
      "Full productivity insights",
      "Public & private sharing",
      "Export to PDF / Markdown",
    ],
    missing: ["Team collaboration", "Admin tools"],
  },
  {
    name: "Team",
    icon: Users,
    monthlyPrice: 29,
    yearlyPrice: 22,
    description: "For teams that think and build together.",
    cta: "Contact Sales",
    ctaHref: "mailto:hello@peblo.app",
    highlighted: false,
    features: [
      "Everything in Pro",
      "Up to 25 team members",
      "Shared workspace & notes",
      "Real-time collaboration",
      "Team analytics dashboard",
      "Admin controls & roles",
      "SSO & advanced security",
      "Priority email support",
    ],
    missing: [],
  },
];

const faqs = [
  { q: "Can I cancel anytime?", a: "Yes. All plans are month-to-month. Cancel from your settings page at any time with no penalties or fees." },
  { q: "Is my data private?", a: "Absolutely. Your notes are encrypted at rest and never used to train AI models. Only you — and who you explicitly share with — can see your notes." },
  { q: "What AI model powers Peblo?", a: "Peblo is powered by Google's Gemini 2.5 Flash via OpenRouter, chosen for its balance of speed, intelligence, and context understanding." },
  { q: "Do you offer student discounts?", a: "Yes! Students and educators receive 40% off Pro plans. Email us with your institution email to get started." },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[hsl(40_15%_95%)] text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-44 pb-16 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-6"
        >
          Pricing
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-5xl md:text-7xl font-light tracking-tight leading-tight mb-6"
        >
          Simple, transparent <br className="hidden md:block" />
          <em className="italic text-foreground/50">pricing.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-foreground/60 font-light max-w-xl mx-auto mb-12"
        >
          Start free, upgrade when you're ready. No hidden fees, no surprise charges.
        </motion.p>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-4 bg-background border border-foreground/10 rounded-full p-1.5"
        >
          <button
            onClick={() => setYearly(false)}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium transition-all",
              !yearly ? "bg-foreground text-background shadow-sm" : "text-foreground/60 hover:text-foreground"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
              yearly ? "bg-foreground text-background shadow-sm" : "text-foreground/60 hover:text-foreground"
            )}
          >
            Yearly
            <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full font-semibold">Save 25%</span>
          </button>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
              className={cn(
                "relative rounded-[36px] p-8 md:p-10 flex flex-col transition-all duration-300 hover:-translate-y-1",
                plan.highlighted
                  ? "bg-foreground text-background shadow-2xl shadow-foreground/20"
                  : "bg-background border border-foreground/10 hover:shadow-xl hover:shadow-foreground/5"
              )}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-semibold px-4 py-1.5 rounded-full border-2 border-background">
                  {plan.badge}
                </div>
              )}

              {/* Header */}
              <div className="mb-8">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center mb-6",
                  plan.highlighted ? "bg-background/15" : "bg-foreground/5"
                )}>
                  <plan.icon className={cn("w-5 h-5", plan.highlighted ? "text-background" : "text-foreground/60")} />
                </div>
                <h2 className="text-2xl font-semibold mb-2">{plan.name}</h2>
                <p className={cn("text-sm font-light leading-relaxed", plan.highlighted ? "text-background/60" : "text-foreground/55")}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={yearly ? "yearly" : "monthly"}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-end gap-2"
                  >
                    <span className="text-5xl font-light tracking-tight">
                      ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className={cn("text-sm mb-2 font-light", plan.highlighted ? "text-background/50" : "text-foreground/40")}>
                      {plan.monthlyPrice === 0 ? "forever" : yearly ? "/mo, billed yearly" : "/month"}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CTA */}
              <Link
                href={plan.ctaHref}
                className={cn(
                  "flex items-center justify-center gap-2 w-full h-12 rounded-full text-sm font-semibold mb-8 transition-all active:scale-[0.97]",
                  plan.highlighted
                    ? "bg-background text-foreground hover:bg-background/90"
                    : "bg-foreground text-background hover:bg-foreground/90"
                )}
              >
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Feature List */}
              <div className="space-y-3 flex-1">
                {plan.features.map((feat) => (
                  <div key={feat} className="flex items-start gap-3 text-sm">
                    <div className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                      plan.highlighted ? "bg-background/20" : "bg-foreground/8"
                    )}>
                      <Check className={cn("w-3 h-3", plan.highlighted ? "text-background" : "text-foreground/70")} />
                    </div>
                    <span className={plan.highlighted ? "text-background/80" : "text-foreground/70"}>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 md:px-12 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs font-semibold tracking-widest uppercase text-foreground/30 mb-4 text-center"
        >
          FAQ
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-light tracking-tight text-center mb-16"
        >
          Common questions
        </motion.h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-background rounded-[20px] border border-foreground/8 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-foreground/[0.02] transition-colors"
              >
                <span className="font-medium pr-6">{faq.q}</span>
                <span className={cn("text-foreground/40 transition-transform duration-200 shrink-0 text-lg font-light", openFaq === i && "rotate-45")}>+</span>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-6 pb-6 text-foreground/60 text-sm leading-relaxed font-light">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[48px] bg-foreground text-background p-14 md:p-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">Start thinking better today.</h2>
          <p className="text-background/60 font-light text-lg max-w-lg mx-auto mb-10">No credit card required. Up and running in under 60 seconds.</p>
          <Link href="/signup" className="inline-flex items-center gap-2 bg-background text-foreground font-semibold text-sm px-8 h-12 rounded-full hover:bg-background/90 transition-all">
            Create Free Account <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
