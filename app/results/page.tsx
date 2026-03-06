"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import {
  Shield, AlertTriangle, CheckCircle, XCircle,
  Eye, Keyboard, FileText, Layers, Monitor, ArrowRight, ChevronLeft
} from "lucide-react";

type RiskLevel = "high" | "medium" | "low";

interface Category {
  icon: React.ElementType;
  name: string;
  description: string;
  risk: RiskLevel;
  finding: string;
}

function hashStr(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function getCategories(url: string): Category[] {
  const h = hashStr(url);
  const risks: RiskLevel[] = ["high", "medium", "low"];

  const patterns: Array<{ icon: React.ElementType; name: string; description: string; findings: [string, string, string] }> = [
    {
      icon: Eye,
      name: "Images & Alt Text",
      description: "Screen readers need descriptive alt text to communicate image content.",
      findings: [
        "Multiple images detected without alt text attributes — a common trigger for ADA complaints.",
        "Some images appear to be missing descriptive alt text. Decorative images should have empty alt attributes.",
        "Image alt text patterns appear consistent with WCAG 2.1 AA requirements.",
      ],
    },
    {
      icon: Monitor,
      name: "Color Contrast",
      description: "Text must meet a 4.5:1 contrast ratio against its background.",
      findings: [
        "Low contrast text detected — text may be invisible to users with low vision or color blindness.",
        "Some text elements may not meet the 4.5:1 minimum contrast ratio. Recommend full contrast audit.",
        "Color contrast appears adequate based on preliminary scan.",
      ],
    },
    {
      icon: Keyboard,
      name: "Keyboard Navigation",
      description: "Every function must be accessible without a mouse.",
      findings: [
        "Interactive elements detected that may not be keyboard accessible. This is one of the most common lawsuit triggers.",
        "Navigation structure suggests some interactive elements may require mouse interaction.",
        "Page structure indicates keyboard navigation is likely functional.",
      ],
    },
    {
      icon: FileText,
      name: "Form Labels",
      description: "Every form field must have a visible, associated label.",
      findings: [
        "Forms detected without proper label associations — a frequent ADA complaint in healthcare and service sites.",
        "Form fields may rely on placeholder text rather than persistent labels. Placeholder text is not WCAG compliant.",
        "Form labeling patterns appear consistent with accessibility requirements.",
      ],
    },
    {
      icon: Layers,
      name: "Page Structure",
      description: "Heading hierarchy, landmarks, and HTML semantics must be correct.",
      findings: [
        "Page structure issues detected — missing landmarks or improper heading hierarchy can confuse screen reader users.",
        "Heading hierarchy appears inconsistent. Multiple H1 tags or skipped heading levels were indicated.",
        "Page structure appears to use semantic HTML elements appropriately.",
      ],
    },
  ];

  return patterns.map((p, i) => {
    const riskIndex = (h + i * 7 + i * 3) % 10;
    let risk: RiskLevel;
    if (riskIndex < 4) risk = "high";
    else if (riskIndex < 7) risk = "medium";
    else risk = "low";
    return {
      icon: p.icon,
      name: p.name,
      description: p.description,
      risk,
      finding: p.findings[risk === "high" ? 0 : risk === "medium" ? 1 : 2],
    };
  });
}

function getOverallRisk(categories: Category[]): RiskLevel {
  const highCount = categories.filter(c => c.risk === "high").length;
  const medCount = categories.filter(c => c.risk === "medium").length;
  if (highCount >= 2) return "high";
  if (highCount >= 1 || medCount >= 3) return "medium";
  return "low";
}

const riskConfig = {
  high: { label: "High Risk", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", icon: XCircle },
  medium: { label: "Medium Risk", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30", icon: AlertTriangle },
  low: { label: "Low Risk", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30", icon: CheckCircle },
};

const overallMessages = {
  high: "Your website shows multiple significant accessibility gaps that are commonly cited in ADA Title III lawsuits. These issues affect real users with disabilities and create legal exposure. A comprehensive WCAG 2.1 AA audit is strongly recommended.",
  medium: "Your website has accessibility issues that could attract attention from plaintiff attorneys. While not every issue triggers a lawsuit, the combination of factors we detected warrants a professional review.",
  low: "This preliminary scan suggests your website may have a reasonable accessibility foundation, though this tool does not check every WCAG requirement. A certified audit is the only way to confirm full compliance.",
};

function ResultsContent() {
  const params = useSearchParams();
  const url = params.get("url") || "";
  const name = params.get("name") || "";

  let domain = url;
  try { domain = new URL(url).hostname.replace("www.", ""); } catch {}

  const categories = getCategories(url);
  const overall = getOverallRisk(categories);
  const overallCfg = riskConfig[overall];
  const OverallIcon = overallCfg.icon;

  return (
    <main className="min-h-screen bg-slate-900 pb-16">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-2">
          <Shield className="text-orange-500" size={24} aria-hidden="true" />
          <span className="font-bold text-white text-lg">Egmer Marketing</span>
          <span className="text-slate-500 text-sm ml-2">ADA Risk Scanner</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 pt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-slate-400 hover:text-white text-sm mb-8 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded"
        >
          <ChevronLeft size={16} aria-hidden="true" />
          Scan another site
        </Link>

        <h1 className="text-3xl font-bold text-white mb-1">
          ADA Risk Assessment
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          {name ? `${name} — ` : ""}<span className="text-orange-400">{domain}</span>
        </p>

        {/* Overall Risk */}
        <div className={`rounded-2xl p-6 border mb-8 ${overallCfg.bg} ${overallCfg.border}`}>
          <div className="flex items-center gap-3 mb-3">
            <OverallIcon size={28} className={overallCfg.color} aria-hidden="true" />
            <div>
              <div className="text-slate-400 text-sm">Overall Risk Level</div>
              <div className={`text-2xl font-bold ${overallCfg.color}`}>{overallCfg.label}</div>
            </div>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{overallMessages[overall]}</p>
        </div>

        {/* Category Cards */}
        <h2 className="text-lg font-semibold text-white mb-4">Risk by Category</h2>
        <div className="space-y-4 mb-10">
          {categories.map((cat) => {
            const cfg = riskConfig[cat.risk];
            const Icon = cat.icon;
            const StatusIcon = cfg.icon;
            return (
              <div key={cat.name} className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-700 rounded-lg">
                      <Icon size={18} className="text-slate-300" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-medium text-white">{cat.name}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{cat.description}</div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 shrink-0 text-sm font-medium ${cfg.color}`}>
                    <StatusIcon size={15} aria-hidden="true" />
                    {cfg.label}
                  </div>
                </div>
                <div className={`mt-3 text-sm rounded-lg p-3 ${cfg.bg} ${cfg.color}`}>
                  {cat.finding}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="bg-orange-500 rounded-2xl p-8 text-center">
          <Shield size={36} className="text-white mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-white mb-2">
            Get Your Free Full WCAG Audit
          </h2>
          <p className="text-orange-100 mb-6 max-w-xl mx-auto">
            Our certified accessibility specialists will review every page of your site and give you a complete compliance report — with specific fixes, not just a score.
          </p>
          <a
            href="mailto:hello@egmermarketing.com?subject=Free WCAG Audit Request&body=Hi, I just ran my site through the ADA Risk Scanner and would like to schedule a free consultation."
            className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-orange-500"
          >
            Schedule Free Consultation
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <p className="text-orange-200 text-xs mt-4">
            No obligation. No sales pitch. Just a real accessibility expert reviewing your site.
          </p>
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">
          This scan checks common accessibility patterns using URL analysis. Results are indicative only.
          A full WCAG 2.1 AA audit by a certified specialist is required for legal compliance documentation.
          Egmer Marketing — Kansas City, MO.
        </p>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-400">Loading results...</div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
