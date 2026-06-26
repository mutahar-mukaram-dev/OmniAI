"use client";

import React, { useState, useEffect } from "react";
import {
  GmailBrandIcon,
  WhatsAppBrandIcon,
  TelegramBrandIcon,
  OutlookBrandIcon,
  ArrowRightIcon,
  PlayIcon,
  SparklesIcon,
  RobotIcon,
  LockIcon,
  CheckIcon
} from "./Icons";

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0);
  const [typingText, setTypingText] = useState("");
  
  const simulationSteps = [
    {
      source: "WhatsApp",
      icon: <WhatsAppBrandIcon className="text-emerald-400" size={18} />,
      message: "Hey, are you free for a call at 3 PM today to discuss the project? Need to lock down the budget.",
      action: "Analyzing WhatsApp chat thread...",
      aiOutput: "Drafted reply: 'Yes, I am available. Let's talk then.' | Added reminder: Project budget call today at 3:00 PM.",
      color: "border-emerald-500/30 shadow-emerald-500/5",
      badgeColor: "bg-emerald-500/10 text-emerald-400"
    },
    {
      source: "Gmail",
      icon: <GmailBrandIcon className="text-red-400" size={18} />,
      message: "Dear partner, please review the attached contract proposal by Friday. Let us know if you need amendments.",
      action: "Extracting deadlines from email...",
      aiOutput: "Summary: Contract review due by Friday. | Added Task: Review partnership proposal contract (Deadline: June 26).",
      color: "border-red-500/30 shadow-red-500/5",
      badgeColor: "bg-red-500/10 text-red-400"
    },
    {
      source: "Telegram",
      icon: <TelegramBrandIcon className="text-sky-400" size={18} />,
      message: "Group notice: Next sprint planning starts tomorrow at 10 AM. Prepare your slide decks and updates.",
      action: "Parsing group announcement...",
      aiOutput: "Summary: Sprint planning scheduled tomorrow. | Blocked time on Outlook Calendar: Sprint planning (10:00 AM - 11:00 AM).",
      color: "border-sky-500/30 shadow-sky-500/5",
      badgeColor: "bg-sky-500/10 text-sky-400"
    },
    {
      source: "Outlook",
      icon: <OutlookBrandIcon className="text-blue-400" size={18} />,
      message: "Calendar Conflict Alert: 'Board Meeting' overlaps with 'Developer Standup' at 11:00 AM.",
      action: "Resolving schedule overlap...",
      aiOutput: "Drafted reschedule request: Sent email to standup host asking to push standup to 12:00 PM.",
      color: "border-blue-500/30 shadow-blue-500/5",
      badgeColor: "bg-blue-500/10 text-blue-400"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % simulationSteps.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let index = 0;
    const fullText = simulationSteps[activeStep].aiOutput;
    setTypingText("");
    
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypingText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 20);

    return () => clearInterval(typingInterval);
  }, [activeStep]);

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Decorative Grids and Blurs */}
      <div className="grid-bg" />
      <div className="radial-glow" />
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Headline & Copy */}
        <div className="lg:col-span-5 flex flex-col gap-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-semibold self-center lg:self-start backdrop-blur-sm shadow-sm border-glow-blue">
            <SparklesIcon size={12} className="animate-spin-slow" />
            <span>Next-Gen Autonomous Personal AI Agent</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            One Secure AI.
            <br />
            <span className="text-gradient-purple-cyan">Connected to your</span>
            <br />
            entire digital life.
          </h1>

          <p className="text-neutral-400 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Sync Gmail, WhatsApp, Telegram, and Outlook instantly. Our autonomous agent filters noise, summarizes long threads, schedules calendars, and tracks actions — all with end-to-end security.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:scale-103 group"
            >
              <span>Connect Your Accounts</span>
              <ArrowRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-sm flex items-center justify-center gap-2 border border-white/10 transition-colors"
            >
              <PlayIcon size={14} fill="currentColor" />
              <span>Watch 1-Min Demo</span>
            </a>
          </div>

          {/* Integration Badges */}
          <div className="pt-6 border-t border-white/5">
            <p className="text-xs text-neutral-500 font-medium mb-3 uppercase tracking-wider">
              Supported Platforms
            </p>
            <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/50 border border-white/5 text-neutral-400 hover:text-white transition-colors">
                <GmailBrandIcon size={16} />
                <span className="text-xs font-semibold">Gmail</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/50 border border-white/5 text-neutral-400 hover:text-white transition-colors">
                <WhatsAppBrandIcon size={16} />
                <span className="text-xs font-semibold">WhatsApp</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/50 border border-white/5 text-neutral-400 hover:text-white transition-colors">
                <TelegramBrandIcon size={16} />
                <span className="text-xs font-semibold">Telegram</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/50 border border-white/5 text-neutral-400 hover:text-white transition-colors">
                <OutlookBrandIcon size={16} />
                <span className="text-xs font-semibold">Outlook</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive AI Assistant Dashboard Mockup */}
        <div className="lg:col-span-7 relative">
          {/* Card Border Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
          
          {/* Main Dashboard Window */}
          <div className="relative glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col h-[520px]">
            {/* Window header */}
            <div className="px-6 py-4 bg-neutral-950/60 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/70" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <span className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="ml-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-900 border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs text-neutral-400 font-medium font-mono">agent-v2.1.0-live</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-xs text-neutral-500">
                  <LockIcon size={12} />
                  <span>E2E Encrypted</span>
                </div>
              </div>
            </div>

            {/* Main Area Layout */}
            <div className="flex flex-1 overflow-hidden">
              
              {/* Sidebar: Platform Status */}
              <div className="w-48 bg-neutral-950/30 border-r border-white/10 p-4 flex flex-col gap-3">
                <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                  Sync Status
                </span>
                
                {simulationSteps.map((step, idx) => (
                  <button
                    key={step.source}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl transition-all duration-300 ${
                      activeStep === idx
                        ? "bg-white/10 border border-white/10"
                        : "hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1 rounded-lg bg-neutral-900">
                        {step.icon}
                      </div>
                      <span className={`text-xs font-semibold ${activeStep === idx ? "text-white" : "text-neutral-400"}`}>
                        {step.source}
                      </span>
                    </div>
                    {activeStep === idx ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                    )}
                  </button>
                ))}

                <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                    <RobotIcon size={14} className="text-purple-400" />
                    <span>Agent: Online</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                    <CheckIcon size={14} className="text-emerald-400" />
                    <span>All Accounts Synced</span>
                  </div>
                </div>
              </div>

              {/* Central Panel: Stream & Processing */}
              <div className="flex-1 flex flex-col bg-neutral-900/10">
                {/* Simulated Incoming Stream */}
                <div className="p-5 flex-1 flex flex-col gap-4 overflow-y-auto">
                  <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                    Recent Message Incoming
                  </span>

                  <div
                    className={`p-4 rounded-xl border bg-neutral-950/60 backdrop-blur-md transition-all duration-500 ${
                      simulationSteps[activeStep].color
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {simulationSteps[activeStep].icon}
                        <span className="text-xs font-bold text-neutral-200">
                          {simulationSteps[activeStep].source}
                        </span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-semibold uppercase ${
                        simulationSteps[activeStep].badgeColor
                      }`}>
                        New Message
                      </span>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed italic">
                      "{simulationSteps[activeStep].message}"
                    </p>
                  </div>

                  {/* processing block */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-purple-500/20 flex items-center justify-center animate-spin">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      </div>
                      <span className="text-[11px] text-purple-400 font-semibold font-mono">
                        {simulationSteps[activeStep].action}
                      </span>
                    </div>
                    
                    <div className="pl-6 border-l border-purple-500/20 py-1">
                      <div className="p-3 bg-purple-950/15 border border-purple-500/10 rounded-xl">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <RobotIcon size={14} className="text-purple-400" />
                          <span className="text-[10px] text-purple-400 font-bold uppercase">
                            OmniAI Agent
                          </span>
                        </div>
                        <p className="text-xs text-neutral-300 font-mono leading-relaxed min-h-[36px]">
                          {typingText}
                          <span className="w-1.5 h-3.5 bg-cyan-400 inline-block ml-0.5 animate-pulse" />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress bar timer indicator */}
                <div className="h-1 w-full bg-neutral-950 overflow-hidden">
                  <div 
                    key={activeStep} 
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-600"
                    style={{
                      animation: "progress 6s linear forwards"
                    }}
                  />
                </div>
              </div>

            </div>
          </div>
          
          {/* Floating UI Widget 1: Calendar Event */}
          <div className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-xl border border-white/10 shadow-lg max-w-[200px] animate-float flex flex-col gap-1">
            <span className="text-[9px] text-neutral-500 font-bold uppercase">Auto-Scheduled</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <span className="text-xs font-bold font-mono">30</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-neutral-200">Budget Call</p>
                <p className="text-[9px] text-neutral-400">Today, 3:00 PM</p>
              </div>
            </div>
          </div>

          {/* Floating UI Widget 2: Security */}
          <div className="absolute -top-6 -right-6 glass-panel p-3.5 rounded-xl border border-white/10 shadow-lg flex items-center gap-2.5 animate-float-slow" style={{ animationDelay: "1.5s" }}>
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <LockIcon size={12} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-neutral-200">Zero-Knowledge API</p>
              <p className="text-[8px] text-neutral-400">GDPR & CCPA Compliant</p>
            </div>
          </div>
        </div>

      </div>

      {/* Tailwind custom animation keyframe styles injected locally to ensure compile success */}
      <style jsx global>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
