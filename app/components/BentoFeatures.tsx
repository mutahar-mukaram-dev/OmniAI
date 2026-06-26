import React from "react";
import {
  RobotIcon,
  BellIcon,
  CalendarIcon,
  LockIcon,
  SparklesIcon,
  GmailBrandIcon,
  WhatsAppBrandIcon,
  TelegramBrandIcon,
  OutlookBrandIcon,
  CheckIcon
} from "./Icons";

export default function BentoFeatures() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20 text-purple-400 text-xs font-semibold self-center">
            <RobotIcon size={12} />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Designed for high-impact productivity
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Stop switching tabs. Let OmniAI operate in the background, keeping you synchronized across all your communication channels.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {/* Card 1: Unified Smart Feed (Large 4-cols on desktop) */}
          <div className="md:col-span-4 p-8 rounded-3xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/25 transition-all duration-300 group flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            {/* Ambient card glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                <RobotIcon size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Unified AI Chief of Staff</h3>
              <p className="text-neutral-400 text-sm max-w-md leading-relaxed">
                OmniAI reads your unread streams from WhatsApp, Telegram, Gmail, and Outlook. It compiles the context and acts as a central brain, surfacing only what needs your attention.
              </p>
            </div>

            {/* Inline Dashboard graphic */}
            <div className="mt-8 border border-white/5 rounded-2xl bg-neutral-950/80 p-4 flex flex-col gap-3 relative overflow-hidden max-w-lg">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-[10px] text-neutral-500 font-bold uppercase">Consolidated Summary</span>
                <span className="text-[9px] text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-950/40">Real-time</span>
              </div>
              <div className="flex gap-2 items-start text-xs border-b border-white/5 pb-2">
                <span className="p-1 rounded bg-neutral-900"><GmailBrandIcon size={12} className="text-red-400" /></span>
                <p className="text-neutral-400"><strong className="text-neutral-200">Email:</strong> Client contract draft approved; sign-off requested.</p>
              </div>
              <div className="flex gap-2 items-start text-xs">
                <span className="p-1 rounded bg-neutral-900"><WhatsAppBrandIcon size={12} className="text-emerald-400" /></span>
                <p className="text-neutral-400"><strong className="text-neutral-200">WhatsApp:</strong> 7 new chat logs summarized. No high priority alerts found.</p>
              </div>
            </div>
          </div>

          {/* Card 2: Smart NLP Reminders (2-cols on desktop) */}
          <div className="md:col-span-2 p-8 rounded-3xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/25 transition-all duration-300 group flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
                <BellIcon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">NLP Task Extraction</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                When someone texts you "Can we review the budget on Monday at noon?", OmniAI automatically processes the schedule and drafts a calendar block.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2 bg-purple-950/10 border border-purple-500/10 rounded-xl p-3 text-xs text-purple-400 font-mono">
              <p className="text-[10px] text-neutral-500 uppercase font-bold">Detected Event</p>
              <div className="flex justify-between items-center mt-1">
                <span>📅 Budget Review</span>
                <span>Mon, 12:00 PM</span>
              </div>
            </div>
          </div>

          {/* Card 3: Contextual Replies (2-cols on desktop) */}
          <div className="md:col-span-2 p-8 rounded-3xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/25 transition-all duration-300 group flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6">
                <SparklesIcon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Contextual Drafts</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                OmniAI analyzes past communication to mimic your tone, drafting accurate email templates or quick WhatsApp updates for your approval.
              </p>
            </div>

            <div className="mt-6 border border-white/5 bg-neutral-900/60 rounded-xl p-3 flex flex-col gap-1 text-[11px]">
              <span className="text-neutral-500 font-bold uppercase text-[9px]">Suggested Reply</span>
              <p className="text-neutral-300 italic">"On it! I will review the updates and get back to you shortly."</p>
            </div>
          </div>

          {/* Card 4: End-to-End Privacy (Large 4-cols on desktop) */}
          <div className="md:col-span-4 p-8 rounded-3xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/25 transition-all duration-300 group flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                <LockIcon size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Zero-Knowledge Security Model</h3>
              <p className="text-neutral-400 text-sm max-w-md leading-relaxed">
                Security is our bottom line. All account credentials and sync streams are end-to-end encrypted. The AI processes messages using secure, sandboxed runtimes, meaning your raw chats are never stored or used to train models.
              </p>
            </div>

            {/* List of security highlights */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><CheckIcon size={12} /></div>
                <span>End-to-End Encryption</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><CheckIcon size={12} /></div>
                <span>Zero-Retention Policy</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><CheckIcon size={12} /></div>
                <span>OAuth 2.0 Access Controls</span>
              </div>
            </div>
          </div>

          {/* Card 5: Smart Calendar Sync (3-cols on desktop) */}
          <div className="md:col-span-3 p-8 rounded-3xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/25 transition-all duration-300 group flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
                <CalendarIcon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Outlook & Google Calendar Sync</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Connect multiple calendars. OmniAI cross-references events across platforms to eliminate double-booking and resolve overlaps automatically.
              </p>
            </div>

            <div className="mt-6 flex gap-2.5 items-center bg-blue-950/15 border border-blue-500/10 rounded-xl p-3.5">
              <CalendarIcon size={18} className="text-blue-400 animate-pulse" />
              <div>
                <p className="text-xs font-bold text-neutral-200">No conflicts found</p>
                <p className="text-[10px] text-neutral-400">2 calendar sources connected</p>
              </div>
            </div>
          </div>

          {/* Card 6: Custom Personas (3-cols on desktop) */}
          <div className="md:col-span-3 p-8 rounded-3xl bg-neutral-950/40 border border-white/5 hover:border-white/10 hover:bg-neutral-900/25 transition-all duration-300 group flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-6">
                <SparklesIcon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Customizable AI Personas</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Fine-tune how your AI responds. Configure it to be concise and professional for Outlook emails, while keeping it warm and casual on WhatsApp.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-neutral-900 border border-white/5 text-neutral-400 font-semibold">Concise</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-neutral-900 border border-white/5 text-neutral-400 font-semibold">Casual WhatsApp</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-neutral-900 border border-white/5 text-neutral-400 font-semibold">Executive Tone</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
