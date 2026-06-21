import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { DashboardLayout } from "../DashboardLayout";
import {
  Package, CheckCircle2, Clock, Star, TrendingUp,
  ArrowRight, CalendarPlus, ChevronRight
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const monthlyData = [
  { month: "Jan", orders: 4, spent: 62 },
  { month: "Feb", orders: 6, spent: 88 },
  { month: "Mar", orders: 3, spent: 45 },
  { month: "Apr", orders: 8, spent: 124 },
  { month: "May", orders: 5, spent: 78 },
  { month: "Jun", orders: 7, spent: 102 },
];

const recentOrders = [
  { id: "DB-1042", items: "3 Shirts, 1 Trouser", service: "Wash + Iron", status: "Ready", amount: "RM 31", date: "10 Jun 2024", paid: false },
  { id: "DB-1039", items: "2 Baju Melayu", service: "Wash + Iron", status: "Being Washed", amount: "RM 24", date: "9 Jun 2024", paid: true },
  { id: "DB-1035", items: "1 Curtain (2 panels)", service: "Wash", status: "Completed", amount: "RM 30", date: "7 Jun 2024", paid: true },
  { id: "DB-1031", items: "1 Suit", service: "Dry Clean", status: "Completed", amount: "RM 20", date: "5 Jun 2024", paid: true },
];

const statusStyle: Record<string, { bg: string; color: string; label: string }> = {
  "Ready": { bg: "#E8F8F0", color: "#1E8F5A", label: "✓ Ready" },
  "Being Washed": { bg: "#FFF8EE", color: "#C07A00", label: "⟳ Being Washed" },
  "Completed": { bg: "#F0F7F3", color: "#6B7B73", label: "✓ Completed" },
};

const statCards = [
  { icon: Package, label: "Total Orders", value: "42", change: "+3 this month", color: "#1E8F5A", bg: "#E8F8F0" },
  { icon: Clock, label: "Active Orders", value: "2", change: "In progress", color: "#C07A00", bg: "#FFF8EE" },
  { icon: CheckCircle2, label: "Completed", value: "40", change: "All successful", color: "#1E8F5A", bg: "#E8F8F0" },
  { icon: Star, label: "Loyalty Points", value: "120", change: "Tier: Gold ⭐", color: "#B8860B", bg: "#FFFBEA" },
];

export function UserDashboard() {
  const navigate = useNavigate();
  return (
    <DashboardLayout title="My Dashboard">
      <div className="space-y-6">
        {/* Welcome Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ background: "linear-gradient(135deg, #0F5D3E, #1E8F5A)", boxShadow: "0 8px 32px rgba(15,93,62,0.25)" }}>
          <div>
            <p style={{ color: "rgba(174,232,196,0.9)", fontSize: "14px" }}>Welcome back,</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "white", fontSize: "24px" }}>Ahmad Faizal 👋</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", marginTop: "4px" }}>You have 2 active orders today</p>
          </div>
          <Link to="/book">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold whitespace-nowrap"
              style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,0.4)", color: "white", fontSize: "14px" }}>
              <CalendarPlus size={16} /> New Booking
            </motion.button>
          </Link>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl"
              style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 16px rgba(15,93,62,0.06)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.bg }}>
                  <s.icon size={18} color={s.color} />
                </div>
                <TrendingUp size={14} color="#AEE8C4" />
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "28px", lineHeight: 1 }}>{s.value}</div>
              <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px", marginTop: "4px" }}>{s.label}</div>
              <div style={{ color: "#6B7B73", fontSize: "11px", marginTop: "2px" }}>{s.change}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Spending Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="p-6 rounded-3xl"
            style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}
          >
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "16px" }}>Monthly Spending</h3>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E8F5A" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1E8F5A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,143,90,0.08)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#6B7B73" }} axisLine={false} tickLine={false} tickFormatter={v => `RM${v}`} />
                  <Tooltip formatter={(v) => [`RM ${v}`, "Spending"]} contentStyle={{ borderRadius: "12px", border: "1px solid rgba(30,143,90,0.15)", fontSize: "13px" }} />
                  <Area type="monotone" dataKey="spent" stroke="#1E8F5A" fill="url(#spendGrad)" strokeWidth={2.5} dot={{ fill: "#1E8F5A", r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
          </motion.div>

          {/* Orders Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="p-6 rounded-3xl"
            style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}
          >
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "16px" }}>Order Count</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,143,90,0.08)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid rgba(30,143,90,0.15)", fontSize: "13px" }} />
                  <Bar dataKey="orders" fill="#1E8F5A" radius={[6, 6, 0, 0]} name="Orders" />
                </BarChart>
              </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="rounded-3xl overflow-hidden"
          style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}
        >
          <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(30,143,90,0.08)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E" }}>Recent Orders</h3>
            <Link to="/tracking" className="flex items-center gap-1" style={{ color: "#1E8F5A", fontSize: "13px", fontWeight: 600 }}>
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(30,143,90,0.08)" }}>
            {recentOrders.map((order) => {
              const s = statusStyle[order.status] || { bg: "#F0F0F0", color: "#666", label: order.status };
              return (
                <div key={order.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-green-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#F0F7F3" }}>
                      <Package size={18} color="#1E8F5A" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px" }}>{order.id}</div>
                      <div style={{ color: "#6B7B73", fontSize: "12px" }}>{order.items} · {order.service}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span style={{ padding: "4px 12px", borderRadius: "999px", background: s.bg, color: s.color, fontSize: "12px", fontWeight: 600 }}>
                      {s.label}
                    </span>
                    <div style={{ color: "#0F5D3E", fontWeight: 700, fontSize: "14px" }}>{order.amount}</div>
                      {!order.paid && order.status === "Ready" && (
                        <Link to="/payment">
                          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            className="px-3 py-1.5 rounded-xl text-white font-semibold text-xs"
                            style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", boxShadow: "0 2px 8px rgba(30,143,90,0.3)" }}>
                            💳 Pay Now
                          </motion.button>
                        </Link>
                      )}
                    <Link to="/tracking">
                      <ChevronRight size={16} color="#6B7B73" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Loyalty Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="rounded-3xl p-6"
          style={{ background: "linear-gradient(135deg, #FFF8EE, #FFE8B8)", border: "1px solid rgba(184,134,11,0.2)" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>⭐</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#7A5200", fontSize: "18px" }}>DOBIBEST Loyalty Program</h3>
              <p style={{ color: "#A07000", fontSize: "13px", marginTop: "4px" }}>You have 120 points. Only 80 more to reach Platinum!</p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2">
              <div className="w-40 h-2 rounded-full overflow-hidden" style={{ background: "rgba(184,134,11,0.2)" }}>
                <div className="h-full rounded-full" style={{ width: "60%", background: "linear-gradient(90deg, #B8860B, #F0B429)" }} />
              </div>
              <span style={{ color: "#7A5200", fontSize: "12px", fontWeight: 600 }}>120 / 200 Points (Gold Tier)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
