"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, ArrowRight, CheckCircle, AlertTriangle, Monitor } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [form, setForm] = useState({ url: "", name: "", email: "", industry: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.url) { setError("Please enter a website URL."); return; }
    setError("");
    setLoading(true);
    const params = new URLSearchParams({
      url: form.url,
      name: form.name,
      email: form.email,
      industry: form.industry,
    });
    setTimeout(() => {
      router.push(`/results?${params.toString()}`);
    }, 1800);
  }

  return (
    <main className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-2">
          <Shield className="text-orange-500" size={24} aria-hidden="true" />
          <span className="font-bold text-white text-lg">Egmer Marketing</span>
          <span className="text-slate-500 text-sm ml-2">ADA Risk Scanner</span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-orange-500/20">
          <AlertTriangle size={14} aria-hidden="true" />
          <span>4,000+ ADA website lawsuits filed in 2025</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Is Your Website an ADA<br />
          <span className="text-orange-500">Lawsuit Target?</span>
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-4">
          Free 60-second accessibility risk scan. Enter your URL below to find out where your site stands — before a plaintiff's attorney does.
        </p>
        <p className="text-slate-500 text-sm">No account required. Results are instant.</p>
      </section>

      {/* Form */}
      <section className="max-w-2xl mx-auto px-6 pb-16">
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-5">
              <div>
                <label htmlFor="url" className="block text-sm font-medium text-slate-300 mb-2">
                  Website URL <span className="text-orange-500" aria-label="required">*</span>
                </label>
                <input
                  id="url"
                  name="url"
                  type="url"
                  placeholder="https://yourbusiness.com"
                  value={form.url}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                  aria-describedby={error ? "url-error" : undefined}
                />
                {error && (
                  <p id="url-error" className="text-red-400 text-sm mt-1" role="alert">{error}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Business Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Acme Plumbing Co."
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@yourbusiness.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-slate-300 mb-2">
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={form.industry}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                >
                  <option value="">Select your industry</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="home-services">Home Services</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="legal">Legal</option>
                  <option value="retail">Retail</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/50 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-800"
              >
                {loading ? (
                  <>
                    <Monitor size={18} className="animate-pulse" aria-hidden="true" />
                    Scanning your website...
                  </>
                ) : (
                  <>
                    Scan My Website
                    <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: Shield, label: "WCAG 2.1 AA Specialists" },
              { icon: CheckCircle, label: "Free — No Credit Card" },
              { icon: AlertTriangle, label: "Results in 60 Seconds" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon size={18} className="text-orange-500" aria-hidden="true" />
                <span className="text-slate-400 text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {[
            { stat: "4,000+", label: "ADA lawsuits filed in 2025" },
            { stat: "$15,000", label: "Average settlement cost" },
            { stat: "$1M", label: "FTC fine for accessiBe widget" },
          ].map(({ stat, label }) => (
            <div key={stat} className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-center">
              <div className="text-2xl font-bold text-orange-500">{stat}</div>
              <div className="text-slate-400 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">
          Egmer Marketing is a WCAG 2.1 AA accessibility specialist based in Kansas City, MO.
          This tool provides a preliminary assessment only — full legal compliance requires a certified audit.
        </p>
      </section>
    </main>
  );
}
