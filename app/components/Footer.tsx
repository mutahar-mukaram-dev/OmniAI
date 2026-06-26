import React from "react";
import { SparklesIcon } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features" },
        { name: "Integrations", href: "#integrations" },
        { name: "Workflow", href: "#workflow" },
        { name: "Pricing", href: "#pricing" },
        { name: "Security Protocols", href: "#" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "#" },
        { name: "Developer APIs", href: "#" },
        { name: "Privacy Whitepaper", href: "#" },
        { name: "System Status", href: "#" },
        { name: "Community Forum", href: "#" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Security Audit", href: "#" },
        { name: "Contact Press", href: "#" },
        { name: "Brand Assets", href: "#" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "GDPR Compliance", href: "#" },
        { name: "DPA (Data Processing)", href: "#" },
        { name: "Cookie Settings", href: "#" }
      ]
    }
  ];

  return (
    <footer className="relative bg-neutral-950 border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute top-0 right-1/10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Upper Footer: Logo + Signup & Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2 group self-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
                <SparklesIcon size={20} className="text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                Omni<span className="text-cyan-400">AI</span>
              </span>
            </a>
            
            <p className="text-neutral-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Synthesize and automate your digital lifecycle. Connected directly to your email, messages, and calendars via zero-knowledge encrypted channels.
            </p>

            {/* Newsletter input */}
            <div className="flex flex-col gap-2 max-w-xs mt-2">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                Subscribe to updates
              </span>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="flex-1 bg-neutral-900 border border-white/5 px-4 py-2 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <button className="px-4 py-2 bg-white text-black hover:bg-neutral-200 text-xs font-bold rounded-xl transition-colors shrink-0">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Links Directories */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {footerLinks.map((dir) => (
              <div key={dir.title} className="flex flex-col gap-4">
                <span className="text-[10px] text-white font-bold uppercase tracking-wider">
                  {dir.title}
                </span>
                <ul className="flex flex-col gap-2.5">
                  {dir.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-xs text-neutral-400 hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Lower Footer: Copyright + Compliance Badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-[11px] text-neutral-500">
            &copy; {currentYear} OmniAI Inc. All rights reserved. Created for secure autonomous assistance.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <span className="text-[10px] text-neutral-500 font-mono">SOC 2 TYPE II COMPLIANT</span>
            <span className="text-[10px] text-neutral-500 font-mono">GDPR DATA SAFE</span>
            <span className="text-[10px] text-neutral-500 font-mono">ISO 27001 AUDITED</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
