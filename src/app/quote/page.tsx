"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { companyInfo, services } from "@/lib/data";

function QuoteForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  
  const [formData, setFormData] = useState({
    serviceType: initialService,
    name: "",
    phone: "",
    email: "",
    location: "",
    budget: "",
    timeline: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Quote Request from ${formData.name}*\n\n*Service:* ${formData.serviceType}\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Location:* ${formData.location}\n*Budget:* ${formData.budget}\n*Timeline:* ${formData.timeline}\n\n*Project Description:*\n${formData.description}`;
    
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/^0/, "254")}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center p-4">
        <div className="card text-center max-w-md animate-scaleIn">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold text-[#1E293B] mb-2">Request Sent!</h1>
          <p className="text-[#64748B] mb-6">
            Thank you for your quote request! We&apos;ll get back to you shortly via WhatsApp.
          </p>
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">J</span>
            </div>
            <span className="font-bold text-[#1E293B]">Get Quote</span>
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="card">
          <h1 className="text-2xl font-bold text-[#1E293B] mb-2">Request a Quote</h1>
          <p className="text-[#64748B] mb-6">
            Fill in the details below and we&apos;ll provide you with a custom quote
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#1E293B] mb-1">
                Service Required *
              </label>
              <select
                required
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="input-field"
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="input-field"
                  placeholder="0707063929"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Location *</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="input-field"
                  placeholder="City/Area"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Budget Range</label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select budget</option>
                  <option value="Under 500K">Under KSh 500,000</option>
                  <option value="500K - 1M">KSh 500,000 - 1,000,000</option>
                  <option value="1M - 5M">KSh 1,000,000 - 5,000,000</option>
                  <option value="5M - 10M">KSh 5,000,000 - 10,000,000</option>
                  <option value="Over 10M">Over KSh 10,000,000</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Timeline</label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="input-field"
                >
                  <option value="">Select timeline</option>
                  <option value="Immediate">Immediate</option>
                  <option value="1-3 months">1-3 months</option>
                  <option value="3-6 months">3-6 months</option>
                  <option value="6-12 months">6-12 months</option>
                  <option value="Not urgent">Not urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1E293B] mb-1">
                Project Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="input-field"
                rows={4}
                placeholder="Describe your project in detail..."
              />
            </div>

            <button type="submit" className="w-full btn-primary">
              Submit via WhatsApp
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav className="md:hidden mobile-nav">
        <div className="flex justify-around py-2">
          {[
            { icon: "🏠", label: "Home", href: "/" },
            { icon: "📦", label: "Materials", href: "/materials" },
            { icon: "🔨", label: "Services", href: "/services" },
            { icon: "📞", label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center p-2 text-xs text-[#64748B] hover:text-[#2563EB]"
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default function QuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center">Loading...</div>}>
      <QuoteForm />
    </Suspense>
  );
}
