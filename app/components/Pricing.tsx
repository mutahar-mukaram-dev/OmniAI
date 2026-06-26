"use client";

import React, { useState } from "react";
import { CheckIcon, SparklesIcon } from "./Icons";

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("monthly");

  const plans = [
    {
      name: "Starter Agent",
      desc: "Perfect for testing the AI waters and organizing basic emails.",
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        "Connect 1 platform (Gmail or Outlook)",
        "50 Smart summaries per month",
        "Basic email draft suggestions",
        "Standard latency response",
        "Community forum support"
      ],
      ctaText: "Start Free Trial",
      isPopular: false,
      glowColor: "border-white/5"
    },
    {
      name: "Pro Agent",
      desc: "Our flagship agent. Connects your chats, calendars, and emails.",
      monthlyPrice: 19,
      yearlyPrice: 15,
      features: [
        "Connect Gmail, Outlook, WhatsApp & Telegram",
        "Unlimited chats & email summaries",
        "NLP Auto-Calendar scheduling",
        "Advanced customized persona & tone selector",
        "Zero-knowledge encrypted cloud sync",
        "Priority AI model latency (under 1s)",
        "24/7 Priority support"
      ],
      ctaText: "Connect Accounts",
      isPopular: true,
      glowColor: "border-cyan-500/50 border-glow-blue shadow-cyan-500/5"
    },
    {
      name: "Business Workspace",
      desc: "For professionals requiring high-compliance enterprise connectivity.",
      monthlyPrice: 49,
      yearlyPrice: 39,
      features: [
        "Unlimited connected channels",
        "HIPAA & GDPR-compliant deployment",
        "Shared team workspace memory",
        "Custom LLM API keys supported",
        "Dedicated agent container deployment",
        "Custom webhook connectors",
        "Dedicated Account Executive support"
      ],
      ctaText: "Contact Sales",
      isPopular: false,
      glowColor: "border-white/5"
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-neutral-950/10">
      {/* Background glowing gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">
            Flexible Pricing Plan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Plans tailored to your stream speed
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Choose a plan that fits your current workflow requirements. Cancel or upgrade anytime, no questions asked.
          </p>

          {/* Monthly / Yearly billing selector */}
          <div className="flex items-center gap-3 self-center mt-6 p-1.5 rounded-full bg-neutral-900 border border-white/5">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                billingPeriod === "monthly"
                  ? "bg-white text-black shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Billed Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annually")}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 ${
                billingPeriod === "annually"
                  ? "bg-white text-black shadow-md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>Billed Annually</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 rounded-3xl bg-neutral-950/40 border flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                plan.isPopular
                  ? "bg-neutral-950/85 scale-102 border-cyan-500/30 shadow-lg shadow-cyan-500/5 z-10"
                  : "border-white/5 hover:border-white/10 hover:bg-neutral-900/10"
              }`}
            >
              {/* Popular tag overlay */}
              {plan.isPopular && (
                <div className="absolute top-0 right-0">
                  <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-bl-2xl bg-cyan-400 text-black text-[10px] font-bold uppercase tracking-wider">
                    <SparklesIcon size={10} />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Price and Details */}
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-white/5">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    ${billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  <span className="text-xs text-neutral-500">/ month</span>
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs text-neutral-300 leading-relaxed">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        plan.isPopular ? "bg-cyan-400/15 text-cyan-400" : "bg-neutral-900 text-neutral-400"
                      }`}>
                        <CheckIcon size={10} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA button */}
              <div className="mt-8">
                <button
                  className={`w-full py-4 rounded-2xl font-bold text-xs transition-all duration-300 hover:scale-102 ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 text-white shadow-md shadow-cyan-500/10"
                      : "bg-neutral-900 border border-white/10 hover:border-white/20 text-white"
                  }`}
                >
                  {plan.ctaText}
                </button>
                <p className="text-[10px] text-center text-neutral-500 mt-3 font-mono">
                  {plan.monthlyPrice === 0 ? "No card required" : "14-day free trial, cancel anytime"}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
