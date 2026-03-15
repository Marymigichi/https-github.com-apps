"use client";

import { useState } from "react";
import Link from "next/link";
import { services, companyInfo } from "@/lib/data";

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const serviceDetails: Record<string, any> = {
    "residential": {
      fullDesc: "Building your dream home is now easier. Our residential construction team handles everything from foundation to finishing.",
      items: [
        "Complete house construction from foundation to roof",
        "Home renovations and remodeling",
        "House extensions and additions",
        "Kitchen and bathroom remodeling",
        "Flooring and tiling",
        "Painting and finishing",
        "Plumbing and electrical installation",
      ],
      pricing: "Starting from KSh 45,000 per square meter",
    },
    "commercial": {
      fullDesc: "Professional commercial construction services for businesses of all sizes.",
      items: [
        "Office building construction",
        "Shop and retail space construction",
        "Warehouse and factory construction",
        "Showroom construction",
        "Commercial renovations",
        "Space planning and design",
      ],
      pricing: "Starting from KSh 50,000 per square meter",
    },
    "big-projects": {
      fullDesc: "Large-scale construction for hotels, apartments, hospitals, and schools.",
      items: [
        "Hotel and lodge construction",
        "Apartment complex construction",
        "Hospital and medical facility construction",
        "School and university buildings",
        "Multi-story building construction",
        "Industrial facility construction",
        "Project management and supervision",
      ],
      pricing: "Custom quote based on project requirements",
    },
    "infrastructure": {
      fullDesc: "Professional infrastructure development including roads, bridges, and drainage systems.",
      items: [
        "Road construction (paved and gravel)",
        "Bridge construction",
        "Drainage systems",
        "Parking lot construction",
        "Storm water management",
        "Earthworks and site preparation",
      ],
      pricing: "Custom quote based on project scope",
    },
    "swimming-pools": {
      fullDesc: "Design and construction of residential and commercial swimming pools.",
      items: [
        "Residential swimming pools",
        "Commercial/institutional pools",
        "Kiddy pools",
        "Infinity pools",
        "Pool water features",
        "Pool maintenance equipment",
        "Landscaping around pools",
      ],
      pricing: "Starting from KSh 2,500,000 for residential pools",
    },
    "roofing-services": {
      fullDesc: "Professional roofing services for all types of buildings.",
      items: [
        "New roof installation",
        "Roof repairs and maintenance",
        "Guttering and downpipe installation",
        "Roof inspections and assessments",
        "Roof waterproofing",
        "Reroofing projects",
        "Skylight installation",
      ],
      pricing: "Starting from KSh 1,200 per square meter",
    },
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">J</span>
            </div>
            <span className="font-bold text-[#1E293B]">Services</span>
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1E293B] mb-4">
            Our Construction Services
          </h1>
          <p className="text-[#64748B] max-w-2xl mx-auto">
            From small home renovations to large-scale projects like hotels, 
            swimming pools, and roads - we have the expertise to handle it all!
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`card p-6 cursor-pointer animate-fadeInUp ${
                selectedService === service.id ? "ring-2 ring-[#2563EB]" : ""
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => setSelectedService(
                selectedService === service.id ? null : service.id
              )}
            >
              <div className="text-4xl mb-3">{service.icon}</div>
              <h3 className="text-xl font-bold text-[#1E293B] mb-2">{service.title}</h3>
              <p className="text-[#64748B] mb-4">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.features.slice(0, 3).map((f: string) => (
                  <span key={f} className="px-2 py-1 bg-[#F0F9FF] text-[#2563EB] text-xs rounded-full">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Service Details */}
        {selectedService && (
          <div className="mt-8 card p-6 animate-scaleIn">
            <h3 className="text-2xl font-bold text-[#1E293B] mb-4">
              {services.find(s => s.id === selectedService)?.title}
            </h3>
            <p className="text-[#64748B] mb-6">
              {serviceDetails[selectedService]?.fullDesc}
            </p>
            
            <h4 className="font-bold text-[#1E293B] mb-3">What&apos;s Included:</h4>
            <ul className="space-y-2 mb-6">
              {serviceDetails[selectedService]?.items.map((item: string) => (
                <li key={item} className="flex items-center gap-2 text-[#64748B]">
                  <span className="text-[#2563EB]">✓</span> {item}
                </li>
              ))}
            </ul>
            
            <div className="bg-[#F0F9FF] rounded-xl p-4 mb-6">
              <p className="font-semibold text-[#2563EB]">
                {serviceDetails[selectedService]?.pricing}
              </p>
            </div>
            
            <Link href={`/quote?service=${selectedService}`} className="btn-primary">
              Request Quote
            </Link>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Need a Custom Quote?</h3>
          <p className="mb-6 opacity-90">
            Tell us about your project and we&apos;ll provide a detailed quote
          </p>
          <Link href="/quote" className="inline-block bg-white text-[#2563EB] px-8 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition">
            Get Free Quote
          </Link>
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

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${companyInfo.whatsapp.replace(/^0/, "254")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20BD5A] transition-all animate-bounce z-50"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
