"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { categories, products, services, companyInfo } from "@/lib/data";

export default function HomePage() {
  const [showConfetti, setShowConfetti] = useState(false);

  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F9FF] to-white">
      {/* Animated Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-xl font-bold">J</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#1E293B]">Jomwami</h1>
              <p className="text-xs text-[#64748B]">Contractors</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/cart" className="relative p-2 bg-[#F0F9FF] rounded-full">
              <svg className="w-6 h-6 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2563EB]/10 to-[#06B6D4]/10"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#06B6D4]/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-2 bg-[#2563EB]/10 rounded-full text-[#2563EB] font-semibold text-sm mb-4 animate-fadeIn">
            📅 Since 2019
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1E293B] mb-4 animate-fadeInUp">
            Your Trusted <span className="text-[#2563EB]">Construction</span> Partner
          </h2>
          <p className="text-xl text-[#64748B] mb-8 animate-fadeInUp stagger-1">
            Order materials online & get professional construction services. 
            From homes to hotels, roads to swimming pools - we build it all!
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-fadeInUp stagger-2">
            <Link href="/materials" className="btn-primary text-lg px-8 py-4">
              🛒 Order Materials
            </Link>
            <Link href="/quote" className="btn-secondary text-lg px-8 py-4">
              📝 Get Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "📦", label: "Order Materials", href: "/materials" },
            { icon: "🔨", label: "Construction Services", href: "/services" },
            { icon: "📞", label: "Contact Us", href: "/contact" },
            { icon: "📍", label: "Track Order", href: "/track" },
          ].map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              className={`card text-center animate-fadeInUp stagger-${i + 1}`}
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="font-semibold text-[#1E293B]">{item.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-[#1E293B] mb-8">
            Browse by Category
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/materials?category=${cat.id}`}
                className="group p-4 rounded-2xl border-2 border-transparent hover:border-[#2563EB] hover:bg-[#F0F9FF] transition-all duration-300 text-center animate-fadeInUp"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <p className="font-semibold text-[#1E293B] text-sm">{cat.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-[#1E293B]">Popular Materials</h3>
            <Link href="/materials" className="text-[#2563EB] font-semibold hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-[#1E293B] mb-4">
            Our Construction Services
          </h3>
          <p className="text-center text-[#64748B] mb-8">
            From small renovations to major projects - we do it all!
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 px-4 bg-gradient-to-r from-[#2563EB] to-[#06B6D4]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h3 className="text-2xl font-bold mb-8">Why Choose Jomwami Contractors?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "✅", title: "Quality Materials", desc: "Sourced from trusted suppliers" },
              { icon: "🚚", title: "Fast Delivery", desc: "Delivery within 24-48 hours" },
              { icon: "💰", title: "Competitive Prices", desc: "Best prices guaranteed" },
            ].map((item, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6 backdrop-blur">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-white/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-[#1E293B] mb-4">Get In Touch</h3>
          <p className="text-[#64748B] mb-6">
            Have questions? Need a quote? Contact us today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${companyInfo.phone}`} className="btn-primary">
              📞 {companyInfo.phone}
            </a>
            <a href={`mailto:${companyInfo.email}`} className="btn-secondary">
              ✉️ {companyInfo.email}
            </a>
            <a
              href={`https://wa.me/${companyInfo.whatsapp.replace(/^0/, "254")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-[#25D366]"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center">
                  <span className="font-bold">J</span>
                </div>
                <div>
                  <p className="font-bold">Jomwami</p>
                  <p className="text-xs text-gray-400">Contractors</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted construction partner since 2019
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/materials" className="hover:text-white">Order Materials</Link></li>
                <li><Link href="/services" className="hover:text-white">Services</Link></li>
                <li><Link href="/quote" className="hover:text-white">Get Quote</Link></li>
                <li><Link href="/track" className="hover:text-white">Track Order</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 {companyInfo.phone}</li>
                <li>✉️ {companyInfo.email}</li>
                <li>
                  <a
                    href={companyInfo.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    🎵 TikTok: @{companyInfo.tiktok}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Jomwami Contractors. All rights reserved.
          </div>
        </div>
      </footer>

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

function ProductCard({ product, index }: { product: any; index: number }) {
  const { addItem } = useCart();

  return (
    <div
      className="card p-3 animate-fadeInUp"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="aspect-square bg-gray-100 rounded-xl mb-3 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="font-semibold text-sm text-[#1E293B] line-clamp-2 mb-1">
        {product.name}
      </h4>
      <p className="text-[#2563EB] font-bold">KSh {product.price.toLocaleString()}</p>
      <p className="text-xs text-gray-400">per {product.unit}</p>
      <button
        onClick={() => addItem(product)}
        className="mt-2 w-full bg-[#2563EB] text-white py-2 rounded-lg text-sm font-semibold hover:bg-[#1D4ED8] transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  return (
    <div
      className="card p-6 animate-fadeInUp"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="text-4xl mb-3">{service.icon}</div>
      <h4 className="text-xl font-bold text-[#1E293B] mb-2">{service.title}</h4>
      <p className="text-[#64748B] mb-4">{service.description}</p>
      <div className="flex flex-wrap gap-2">
        {service.features.slice(0, 3).map((f: string) => (
          <span key={f} className="px-2 py-1 bg-[#F0F9FF] text-[#2563EB] text-xs rounded-full">
            {f}
          </span>
        ))}
      </div>
      <Link
        href={`/services?id=${service.id}`}
        className="mt-4 inline-block text-[#2563EB] font-semibold hover:underline"
      >
        Learn More →
      </Link>
    </div>
  );
}
