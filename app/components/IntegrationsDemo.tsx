"use client";

import React, { useState } from "react";
import {
  GmailBrandIcon,
  WhatsAppBrandIcon,
  TelegramBrandIcon,
  OutlookBrandIcon,
  CheckIcon,
  RobotIcon,
  SparklesIcon,
  ArrowRightIcon
} from "./Icons";

export default function IntegrationsDemo() {
  const [activeTab, setActiveTab] = useState<"whatsapp" | "telegram" | "gmail" | "outlook">("whatsapp");
  const [isConnected, setIsConnected] = useState({
    whatsapp: true,
    telegram: false,
    gmail: true,
    outlook: false
  });
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([
    "Agent listening on WhatsApp Webhook...",
    "Found 14 new messages from 3 group chats."
  ]);
  const [aiOutput, setAiOutput] = useState<string>(
    "Group: Dev Team Standup\n- John completed landing page layout.\n- Sarah is stuck on database migrations.\n- Actions: Added Sync Meeting (Tomorrow, 10 AM) to Outlook."
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const triggerSimulate = (platform: typeof activeTab) => {
    setIsProcessing(true);
    setSimulatedLogs(["Syncing metadata...", "Connecting to secure OAuth 2.0 tunnel..."]);
    setAiOutput("Processing chat streams...");
    
    setTimeout(() => {
      if (platform === "whatsapp") {
        setSimulatedLogs([
          "Listening on encrypted WhatsApp Webhook API...",
          "Synced 8 chats containing 42 recent messages."
        ]);
        setAiOutput(
          "Group: Product Launch Prep\n- Mark requested copy review by EOD.\n- Lisa sent updated assets folder link.\n- Action Item: Review Launch Assets (Reminder set for 6:00 PM today)."
        );
      } else if (platform === "telegram") {
        setSimulatedLogs([
          "Accessing MTProto Telegram client API...",
          "Scanning 4 channels & 2 direct chats for keywords."
        ]);
        setAiOutput(
          "Channel: Tech News Alerts\n- AI safety regulations updated in EU.\n- Actionable Direct Message: David asked if you can join the podcast recording tomorrow.\n- Action: Proposal scheduled for 2:00 PM tomorrow."
        );
      } else if (platform === "gmail") {
        setSimulatedLogs([
          "Retrieving unread inbox messages via Gmail API...",
          "Filtered 3 spam newsletters, identified 2 high-priority emails."
        ]);
        setAiOutput(
          "From: billing@server-host.com\n- Invoice #29401 paid successfully ($49.00).\nFrom: boss@corp.com\n- Title: 'Ugent Draft Needed'\n- Action: Drafted reply response acknowledging guidelines. Saved to Gmail drafts."
        );
      } else if (platform === "outlook") {
        setSimulatedLogs([
          "Authenticating Microsoft Graph API client...",
          "Checking calendar availability & active conflicts."
        ]);
        setAiOutput(
          "Calendar Summary (June 23):\n- 09:00 AM: Sprint Planning (No conflict)\n- 11:30 AM: Dentist Appointment (No conflict)\n- Action Item: Created block 'Prepare Slides' for 4:00 PM today."
        );
      }
      setIsProcessing(false);
    }, 1500);
  };

  const handleConnectionToggle = (platform: keyof typeof isConnected) => {
    setIsConnected(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }));
  };

  const platforms = [
    {
      id: "whatsapp" as const,
      name: "WhatsApp",
      icon: <WhatsAppBrandIcon size={20} />,
      color: "text-emerald-400",
      bgHover: "hover:bg-emerald-500/5",
      borderColor: "border-emerald-500/20"
    },
    {
      id: "telegram" as const,
      name: "Telegram",
      icon: <TelegramBrandIcon size={20} />,
      color: "text-sky-400",
      bgHover: "hover:bg-sky-500/5",
      borderColor: "border-sky-500/20"
    },
    {
      id: "gmail" as const,
      name: "Gmail",
      icon: <GmailBrandIcon size={20} />,
      color: "text-red-400",
      bgHover: "hover:bg-red-500/5",
      borderColor: "border-red-500/20"
    },
    {
      id: "outlook" as const,
      name: "Outlook",
      icon: <OutlookBrandIcon size={20} />,
      color: "text-blue-400",
      bgHover: "hover:bg-blue-500/5",
      borderColor: "border-blue-500/20"
    }
  ];

  return (
    <section id="integrations" className="py-24 bg-neutral-950/20 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl flex flex-col gap-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-semibold self-start">
              <SparklesIcon size={12} />
              <span>Interactive Simulator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Test your integrations in real-time
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Click through the tabs below to connect or simulate an AI Agent run. Watch how OmniAI structures outputs without sending your raw chats to foreign servers.
            </p>
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Columns: Platform Selectors */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                onClick={() => {
                  setActiveTab(platform.id);
                  triggerSimulate(platform.id);
                }}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                  activeTab === platform.id
                    ? "bg-neutral-900/60 border-white/20 shadow-md"
                    : "bg-neutral-950/30 border-white/5 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-neutral-950 flex items-center justify-center ${platform.color} border border-white/5`}>
                    {platform.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{platform.name}</h4>
                    <span className="text-[10px] text-neutral-500">
                      {isConnected[platform.id] ? "Connected" : "Not connected"}
                    </span>
                  </div>
                </div>

                {/* Connection switch */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConnectionToggle(platform.id);
                  }}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                    isConnected[platform.id]
                      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500/10"
                      : "border-white/10 bg-neutral-900 text-neutral-400 hover:text-white"
                  }`}
                >
                  {isConnected[platform.id] ? "Connected" : "Connect"}
                </button>
              </div>
            ))}
          </div>

          {/* Right Columns: Output Monitor Console */}
          <div className="lg:col-span-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-3xl blur-lg" />
            
            <div className="relative glass-panel rounded-3xl overflow-hidden border border-white/10 flex flex-col h-full min-h-[380px]">
              
              {/* Header */}
              <div className="px-6 py-4 bg-neutral-950/60 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs text-neutral-400 font-mono font-bold uppercase">
                    Agent Processor Console — {activeTab.toUpperCase()}
                  </span>
                </div>

                <button
                  onClick={() => triggerSimulate(activeTab)}
                  disabled={isProcessing}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors disabled:opacity-50"
                >
                  {isProcessing ? "Analyzing..." : "Trigger AI Agent Scan"}
                </button>
              </div>

              {/* Console Body */}
              <div className="flex-1 p-6 flex flex-col gap-6 font-mono text-xs">
                
                {/* Simulated Logs */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mb-1">
                    System Telemetry Log
                  </span>
                  {simulatedLogs.map((log, index) => (
                    <div key={index} className="flex gap-2 items-center text-neutral-400">
                      <span className="text-neutral-600">[{index + 1}]</span>
                      <span className="text-neutral-500">&gt;&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="flex gap-2 items-center text-cyan-400 animate-pulse">
                      <span className="text-cyan-600">[*]</span>
                      <span>&gt;&gt; Listening to incoming streams...</span>
                    </div>
                  )}
                </div>

                {/* AI Agent Output Card */}
                <div className="flex-1 border border-purple-500/10 bg-purple-950/5 rounded-2xl p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between border-b border-purple-500/10 pb-2">
                    <div className="flex items-center gap-2">
                      <RobotIcon size={14} className="text-purple-400" />
                      <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                        Extracted Summaries & Tasks
                      </span>
                    </div>
                    <span className="text-[9px] text-neutral-500 uppercase">Output Encrypted</span>
                  </div>

                  <pre className="text-neutral-300 leading-relaxed font-mono whitespace-pre-wrap text-[11px] flex-1">
                    {aiOutput}
                  </pre>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
