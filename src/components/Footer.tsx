import React from "react";
import { Twitter, Linkedin, Github, Heart, MessageSquare, Info, ShieldAlert } from "lucide-react";

interface FooterProps {
  onContactSupport?: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onContactSupport,
  onOpenPrivacy,
  onOpenTerms
}) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-8 mt-16 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-6">
        
        {/* Top segment: Branding & Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-slate-850/60">
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white font-bold tracking-tight">
              <span className="bg-emerald-950 text-amber-300 px-2 py-0.5 rounded text-[10px] font-mono border border-amber-400/20">v2.4.1</span>
              NyansaIQ EdTech Platform
            </div>
            <p className="text-slate-500 max-w-sm text-[11px] leading-relaxed">
              Multi-tenant academic outcomes prediction & high-fidelity continuous terminal grading Interventions.
            </p>
          </div>

          {/* Useful Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold text-slate-300">
            <button 
              onClick={onOpenPrivacy || (() => alert("Privacy Policy:\n\nYour data is secured under standard encryption covenants and complies fully with national educational storage directives (Ghana Data Protection Act)."))} 
              className="hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ShieldAlert size={12} />
              Privacy Policy
            </button>
            <button 
              onClick={onOpenTerms || (() => alert("Terms of Service:\n\nBy accessing NyansaIQ SaaS platforms, you agree to fair licensing limits, active academic SLA guidelines, and WAEC continuous assessment entry rules."))} 
              className="hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Info size={12} />
              Terms of Service
            </button>
            <button 
              onClick={onContactSupport || (() => alert("NyansaIQ Platform Support:\n\nFor enterprise questions or SLA concerns, email us at support@nyansaiq.edu or submit a ticket in the admin help desk."))} 
              className="hover:text-amber-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <MessageSquare size={12} />
              Contact Support
            </button>
          </div>
        </div>

        {/* Bottom segment: Credits & Socials */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <div className="text-center sm:text-left space-y-0.5">
            <div>
              &copy; 2026 NyansaIQ Inc. All rights reserved.
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-1">
              <span>Built by</span>
              <strong className="text-slate-300 tracking-wide font-extrabold uppercase hover:text-amber-400 transition-colors">
                MAKOR STUDIO
              </strong>
              <span>with</span>
              <Heart size={10} className="text-rose-500 fill-current animate-pulse" />
              <span>in Accra, Ghana.</span>
            </div>
          </div>

          {/* Future-ready social media link placeholders */}
          <div className="flex items-center gap-3">
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition"
              title="Follow us on Twitter/X"
            >
              <Twitter size={14} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition"
              title="Connect on LinkedIn"
            >
              <Linkedin size={14} />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition"
              title="Star on GitHub"
            >
              <Github size={14} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
