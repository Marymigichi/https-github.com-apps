"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { companyInfo } from "@/lib/data";

interface Order {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  createdAt: string;
}

const statusSteps = [
  { key: "pending", label: "Order Placed", icon: "📝" },
  { key: "confirmed", label: "Confirmed", icon: "✅" },
  { key: "processing", label: "Processing", icon: "⚙️" },
  { key: "shipped", label: "Shipped", icon: "🚚" },
  { key: "delivered", label: "Delivered", icon: "🏠" },
];

export default function TrackPage() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchOrder = () => {
    if (!orderId.trim()) return;
    
    setLoading(true);
    setNotFound(false);
    setOrder(null);

    // Simulate search
    setTimeout(() => {
      const orders = JSON.parse(localStorage.getItem("jomwami-orders") || "[]") as Order[];
      const found = orders.find((o) => o.id.toLowerCase() === orderId.toUpperCase());
      
      if (found) {
        setOrder(found);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }, 500);
  };

  const getCurrentStep = () => {
    if (!order) return 0;
    const index = statusSteps.findIndex((s) => s.key === order.status);
    return index >= 0 ? index : 0;
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">J</span>
            </div>
            <span className="font-bold text-[#1E293B]">Track Order</span>
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="card mb-6">
          <h1 className="text-2xl font-bold text-[#1E293B] mb-4">Track Your Order</h1>
          <p className="text-[#64748B] mb-4">
            Enter your order ID to track the progress of your order
          </p>
          <div className="flex gap-3">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g., JWC-ABC123"
              className="input-field flex-1"
            />
            <button onClick={searchOrder} className="btn-primary">
              Track
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="card text-center py-8">
            <div className="animate-spin w-10 h-10 border-4 border-[#2563EB] border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-[#64748B]">Searching for your order...</p>
          </div>
        )}

        {/* Not Found */}
        {notFound && (
          <div className="card text-center py-8 animate-fadeIn">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-xl font-bold text-[#1E293B] mb-2">Order Not Found</h2>
            <p className="text-[#64748B] mb-4">
              We couldn&apos;t find an order with that ID. Please check and try again.
            </p>
            <p className="text-sm text-[#64748B]">
              Order ID format: JWC-XXXXXXXX
            </p>
          </div>
        )}

        {/* Order Found */}
        {order && (
          <div className="space-y-6 animate-fadeInUp">
            {/* Order Info */}
            <div className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-[#64748B]">Order ID</p>
                  <p className="text-xl font-bold text-[#2563EB]">{order.id}</p>
                </div>
                <span className={`badge badge-${order.status}`}>
                  {order.status.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-[#64748B]">
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Progress Steps */}
            <div className="card">
              <h3 className="font-bold text-[#1E293B] mb-6">Order Progress</h3>
              <div className="relative">
                <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 rounded">
                  <div
                    className="h-full bg-[#2563EB] rounded transition-all duration-500"
                    style={{ width: `${(getCurrentStep() / 4) * 100}%` }}
                  ></div>
                </div>
                <div className="relative flex justify-between">
                  {statusSteps.map((step, index) => (
                    <div key={step.key} className="text-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mx-auto mb-2 transition-all ${
                          index <= getCurrentStep()
                            ? "bg-[#2563EB] text-white"
                            : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {step.icon}
                      </div>
                      <p className={`text-xs ${index <= getCurrentStep() ? "text-[#2563EB] font-semibold" : "text-gray-400"}`}>
                        {step.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="card">
              <h3 className="font-bold text-[#1E293B] mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="font-semibold text-[#1E293B]">{item.name}</p>
                      <p className="text-sm text-[#64748B]">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">KSh {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total</span>
                  <span className="text-[#2563EB]">KSh {order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="card bg-[#F0F9FF]">
              <p className="text-[#64748B] mb-4">
                Have questions about your order? Contact us!
              </p>
              <div className="flex gap-3">
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="flex-1 btn-primary text-center"
                >
                  📞 Call
                </a>
                <a
                  href={`https://wa.me/${companyInfo.whatsapp.replace(/^0/, "254")}?text=${encodeURIComponent(`Hi, I have a question about my order ${order.id}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] text-white text-center py-3 rounded-xl font-semibold"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Help */}
        <div className="card mt-6">
          <h3 className="font-bold text-[#1E293B] mb-3">Need Help?</h3>
          <p className="text-[#64748B] text-sm mb-4">
            If you don&apos;t have an order ID, you can still contact us to inquire about your order.
          </p>
          <Link href="/contact" className="btn-secondary w-full text-center">
            Contact Support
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
    </div>
  );
}
