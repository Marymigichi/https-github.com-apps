"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { companyInfo } from "@/lib/data";

type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered";

interface Order {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  createdAt: string;
}

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);

    // Generate order ID
    const newOrderId = `JWC-${Date.now().toString(36).toUpperCase()}`;
    setOrderId(newOrderId);

    // Simulate order creation (in production, this would go to database)
    const order: Order = {
      id: newOrderId,
      items: items.map(i => ({
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price
      })),
      total,
      status: "pending",
      customerName: formData.name,
      customerPhone: formData.phone,
      customerEmail: formData.email,
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage for demo
    const existingOrders = JSON.parse(localStorage.getItem("jomwami-orders") || "[]");
    localStorage.setItem("jomwami-orders", JSON.stringify([order, ...existingOrders]));

    // Send WhatsApp message to owner
    const message = `*New Order from ${formData.name}*\n\n*Order ID:* ${newOrderId}\n*Items:*\n${items.map(i => `• ${i.product.name} x${i.quantity} = KSh ${(i.product.price * i.quantity).toLocaleString()}`).join("\n")}\n\n*Total: KSh ${total.toLocaleString()}*\n\n*Customer:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}`;
    
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/^0/, "254")}?text=${encodeURIComponent(message)}`;

    // Show success
    setOrderPlaced(true);
    clearCart();

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
    setIsCheckingOut(false);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center p-4">
        <div className="card text-center max-w-md animate-scaleIn">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-[#1E293B] mb-2">Order Placed!</h1>
          <p className="text-[#64748B] mb-4">
            Thank you for your order! We&apos;ve received your request.
          </p>
          <div className="bg-[#F0F9FF] rounded-xl p-4 mb-4">
            <p className="text-sm text-[#64748B]">Order ID</p>
            <p className="text-xl font-bold text-[#2563EB]">{orderId}</p>
          </div>
          <p className="text-sm text-[#64748B] mb-6">
            You will receive updates via WhatsApp at <strong>{formData.phone}</strong> 
            <br />and email at <strong>{formData.email}</strong>
          </p>
          <div className="flex gap-4">
            <Link href="/track" className="btn-primary flex-1">
              Track Order
            </Link>
            <Link href="/" className="btn-secondary flex-1">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F0F9FF]">
        <header className="sticky top-0 z-50 bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">J</span>
              </div>
              <span className="font-bold text-[#1E293B]">Cart</span>
            </Link>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Your Cart is Empty</h2>
          <p className="text-[#64748B] mb-6">Start ordering construction materials!</p>
          <Link href="/materials" className="btn-primary">
            Browse Materials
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
            <span className="font-bold text-[#1E293B]">Cart</span>
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-[#1E293B] mb-6">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="card flex gap-4 animate-fadeInUp">
                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1E293B]">{item.product.name}</h3>
                  <p className="text-[#2563EB] font-bold">
                    KSh {item.product.price.toLocaleString()} / {item.product.unit}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                    >
                      -
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="ml-auto text-red-500 hover:text-red-700"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#1E293B]">
                    KSh {(item.product.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <div className="card h-fit sticky top-20">
            <h3 className="font-bold text-[#1E293B] mb-4">Checkout</h3>
            <div className="border-t border-b border-gray-100 py-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-[#64748B]">Subtotal</span>
                <span className="font-semibold">KSh {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-[#64748B]">Delivery</span>
                <span className="text-[#64748B]">TBD</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span className="text-[#2563EB]">KSh {total.toLocaleString()}</span>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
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
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Delivery Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="input-field"
                  rows={2}
                  placeholder="Where should we deliver?"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1E293B] mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="input-field"
                  rows={2}
                  placeholder="Any special instructions?"
                />
              </div>
              <button
                type="submit"
                disabled={isCheckingOut}
                className="w-full btn-primary disabled:opacity-50"
              >
                {isCheckingOut ? "Placing Order..." : "Place Order via WhatsApp"}
              </button>
            </form>
          </div>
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
