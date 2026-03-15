"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { companyInfo } from "@/lib/data";

interface Order {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered";
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  createdAt: string;
}

type TabType = "orders" | "analytics";

function getInitialAuth(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("jomwami-admin-auth") === "true";
}

function getInitialOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem("jomwami-orders");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>(getInitialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("orders");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [authenticated, setAuthenticated] = useState(getInitialAuth);
  const [password, setPassword] = useState("");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check - in production use proper auth
    if (password === "jomwami2024") {
      localStorage.setItem("jomwami-admin-auth", "true");
      setAuthenticated(true);
    } else {
      alert("Invalid password");
    }
  };

  const updateOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    const updatedOrders = orders.map((o) =>
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);
    localStorage.setItem("jomwami-orders", JSON.stringify(updatedOrders));
    
    // Update selected order
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const logout = () => {
    localStorage.removeItem("jomwami-admin-auth");
    setAuthenticated(false);
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = filterStatus === "all" || o.status === filterStatus;
    const matchesSearch = !searchQuery || 
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerPhone.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const processingOrders = orders.filter((o) => o.status === "processing" || o.status === "confirmed").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#F0F9FF] flex items-center justify-center p-4">
        <div className="card w-full max-w-md">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-bold">J</span>
            </div>
            <h1 className="text-2xl font-bold text-[#1E293B]">Admin Login</h1>
            <p className="text-[#64748B]">Jomwami Contractors Dashboard</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#1E293B] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="Enter admin password"
              />
            </div>
            <button type="submit" className="w-full btn-primary">
              Login
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link href="/" className="text-[#2563EB] text-sm">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">J</span>
              </div>
              <div>
                <h1 className="font-bold text-[#1E293B]">Admin Dashboard</h1>
                <p className="text-xs text-[#64748B]">Jomwami Contractors</p>
              </div>
            </div>
            <button onClick={logout} className="text-sm text-red-500 hover:text-red-700">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="card p-4">
            <p className="text-sm text-[#64748B]">Total Orders</p>
            <p className="text-2xl font-bold text-[#2563EB]">{orders.length}</p>
          </div>
          <div className="card p-4">
            <p className="text-sm text-[#64748B]">Pending</p>
            <p className="text-2xl font-bold text-[#F59E0B]">{pendingOrders}</p>
          </div>
          <div className="card p-4">
            <p className="text-sm text-[#64748B]">Processing</p>
            <p className="text-2xl font-bold text-[#2563EB]">{processingOrders}</p>
          </div>
          <div className="card p-4">
            <p className="text-sm text-[#64748B]">Revenue</p>
            <p className="text-2xl font-bold text-[#10B981]">KSh {(totalRevenue / 1000000).toFixed(1)}M</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "orders"
                ? "bg-[#2563EB] text-white"
                : "bg-white text-[#64748B]"
            }`}
          >
            Orders ({filteredOrders.length})
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-2 rounded-lg font-semibold ${
              activeTab === "analytics"
                ? "bg-[#2563EB] text-white"
                : "bg-white text-[#64748B]"
            }`}
          >
            Analytics
          </button>
        </div>

        {activeTab === "orders" && (
          <>
            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
              <input
                type="text"
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field flex-1 min-w-[200px]"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input-field"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="card text-center py-8">
                  <p className="text-[#64748B]">No orders found</p>
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className={`card cursor-pointer ${
                      selectedOrder?.id === order.id ? "ring-2 ring-[#2563EB]" : ""
                    }`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-bold text-[#2563EB]">{order.id}</p>
                        <p className="font-semibold text-[#1E293B]">{order.customerName}</p>
                        <p className="text-sm text-[#64748B]">{order.customerPhone}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">KSh {order.total.toLocaleString()}</p>
                        <span className={`badge badge-${order.status}`}>
                          {order.status.toUpperCase()}
                        </span>
                        <p className="text-xs text-[#64748B] mt-1">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {activeTab === "analytics" && (
          <div className="card">
            <h3 className="font-bold text-[#1E293B] mb-4">Sales Analytics</h3>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-[#64748B] mb-2">Revenue Breakdown</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-100 rounded-full h-4">
                    <div
                      className="bg-[#2563EB] h-4 rounded-full"
                      style={{ width: "100%" }}
                    ></div>
                  </div>
                  <span className="font-bold">KSh {totalRevenue.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[#F0F9FF] rounded-xl p-4">
                  <p className="text-sm text-[#64748B]">Pending Orders</p>
                  <p className="text-2xl font-bold text-[#F59E0B]">{pendingOrders}</p>
                </div>
                <div className="bg-[#F0F9FF] rounded-xl p-4">
                  <p className="text-sm text-[#64748B]">Delivered Orders</p>
                  <p className="text-2xl font-bold text-[#10B981]">{deliveredOrders}</p>
                </div>
              </div>

              <div className="bg-[#F0F9FF] rounded-xl p-4">
                <p className="text-sm text-[#64748B] mb-2">Average Order Value</p>
                <p className="text-2xl font-bold text-[#2563EB]">
                  KSh {orders.length > 0 ? Math.round(totalRevenue / orders.length).toLocaleString() : 0}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scaleIn">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-[#1E293B]">Order Details</h2>
                <p className="text-[#2563EB] font-bold">{selectedOrder.id}</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Customer Info */}
            <div className="bg-[#F0F9FF] rounded-xl p-4 mb-4">
              <h3 className="font-semibold text-[#1E293B] mb-2">Customer Info</h3>
              <div className="grid md:grid-cols-2 gap-2 text-sm">
                <p><span className="text-[#64748B]">Name:</span> {selectedOrder.customerName}</p>
                <p><span className="text-[#64748B]">Phone:</span> {selectedOrder.customerPhone}</p>
                <p><span className="text-[#64748B]">Email:</span> {selectedOrder.customerEmail}</p>
                <p><span className="text-[#64748B]">Date:</span> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
              </div>
            </div>

            {/* Items */}
            <div className="mb-4">
              <h3 className="font-semibold text-[#1E293B] mb-2">Items</h3>
              <div className="space-y-2">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-gray-100">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-[#64748B]">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">KSh {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 pt-2 font-bold">
                <span>Total</span>
                <span className="text-[#2563EB] text-lg">KSh {selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            {/* Update Status */}
            <div>
              <h3 className="font-semibold text-[#1E293B] mb-2">Update Status</h3>
              <div className="flex flex-wrap gap-2">
                {(["pending", "confirmed", "processing", "shipped", "delivered"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => updateOrderStatus(selectedOrder.id, status)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                      selectedOrder.status === status
                        ? "bg-[#2563EB] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-3">
              <a
                href={`tel:${selectedOrder.customerPhone}`}
                className="flex-1 btn-primary text-center"
              >
                📞 Call Customer
              </a>
              <a
                href={`https://wa.me/${selectedOrder.customerPhone.replace(/^0/, "254")}`}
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
    </div>
  );
}
