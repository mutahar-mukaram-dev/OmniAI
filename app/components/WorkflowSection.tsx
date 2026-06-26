import React from "react";
import {
  LockIcon,
  SearchIcon,
  RobotIcon,
  CheckIcon,
  ArrowRightIcon
} from "./Icons";

export default function WorkflowSection() {
  const steps = [
    {
      num: "01",
      title: "Grant Secure OAuth Access",
      desc: "Authenticate your Gmail or Outlook via secure official APIs. For WhatsApp and Telegram, connect via read-only secure instances. We never ask for password credentials.",
      icon: <LockIcon size={20} className="text-cyan-400" />,
      color: "border-cyan-500/20 shadow-cyan-500/5",
      badgeColor: "bg-cyan-500/10 text-cyan-400"
    },
    {
      num: "02",
      title: "Continuous Stream Monitor",
      desc: "Our agent monitors incoming message metadata in the background. It evaluates sender priority, scans for urgencies, and silences notifications from noisy threads.",
      icon: <SearchIcon size={20} className="text-purple-400" />,
      color: "border-purple-500/20 shadow-purple-500/5",
      badgeColor: "bg-purple-500/10 text-purple-400"
    },
    {
      num: "03",
      title: "Contextual AI Synthesis",
      desc: "When a task or action is detected, the AI extracts deadlines, summarizes long conversations, and drafts high-fidelity replies using your personal tone of voice.",
      icon: <RobotIcon size={20} className="text-pink-400" />,
      color: "border-pink-500/20 shadow-pink-500/5",
      badgeColor: "bg-pink-500/10 text-pink-400"
    },
    {
      num: "04",
      title: "Confirm & Deploy Actions",
      desc: "Approve draft replies in one-tap or let the agent auto-schedule meetings. Receive a daily morning briefing summarizing all actions taken while you slept.",
      icon: <CheckIcon size={20} className="text-emerald-400" />,
      color: "border-emerald-500/20 shadow-emerald-500/5",
      badgeColor: "bg-emerald-500/10 text-emerald-400"
    }
  ];

  return (
    <section id="workflow" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">
            Step-by-step Execution
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How OmniAI manages your communications
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            From the initial login to daily autonomous briefings, here is what goes on behind the scenes to save you 10+ hours every single week.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector line for large screens */}
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 z-0" />

          {steps.map((step, index) => (
            <div
              key={step.num}
              className={`p-6 rounded-2xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/10 transition-all duration-300 flex flex-col h-full relative z-10 ${step.color}`}
            >
              {/* Top Row: Icon & Step Num */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/5 flex items-center justify-center shadow-lg">
                  {step.icon}
                </div>
                <span className="text-3xl font-extrabold text-neutral-800 font-mono tracking-tight select-none">
                  {step.num}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-base font-bold text-white mb-3 tracking-tight">
                {step.title}
              </h3>
              
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
                {step.desc}
              </p>

              {/* Status Indicator */}
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${step.badgeColor}`}>
                  Active Protocol
                </span>
              </div>
            </div>
          ))}

        </div>

        {/* CTA section bottom */}
        <div className="mt-20 glass-panel rounded-3xl p-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-2 text-center sm:text-left">
            <h4 className="text-lg font-bold text-white">Have a custom business workspace setup?</h4>
            <p className="text-neutral-400 text-xs max-w-md leading-relaxed">
              We offer bespoke enterprise integrations including Slack, Teams, and self-hosted databases with HIPAA compliance.
            </p>
          </div>
          <a
            href="#pricing"
            className="relative z-10 w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 text-white font-semibold text-xs hover:bg-white hover:text-black hover:border-white transition-all duration-300 text-center flex items-center justify-center gap-2"
          >
            <span>Talk to Enterprise</span>
            <ArrowRightIcon size={12} />
          </a>
        </div>

      </div>
    </section>
  );
}
