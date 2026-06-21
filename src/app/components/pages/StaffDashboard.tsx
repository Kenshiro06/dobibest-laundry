import { Link } from "react-router";
import { motion } from "motion/react";
import { StaffLayout } from "../StaffLayout";
import { TrendingUp, TrendingDown, Package, Users, CreditCard, Truck, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

const revenueData = [
  { day: "Mon", revenue: 420, orders: 12 },
  { day: "Tue", revenue: 380, orders: 9 },
  { day: "Wed", revenue: 560, orders: 18 },
  { day: "Thu", revenue: 490, orders: 14 },
  { day: "Fri", revenue: 680, orders: 22 },
  { day: "Sat", revenue: 820, orders: 28 },
  { day: "Sun", revenue: 340, orders: 8 },
];

const serviceData = [
  { name: "Wash + Iron", value: 45, color: "#1E8F5A" },
  { name: "Wash Only", value: 28, color: "#AEE8C4" },
  { name: "Dry Cleaning", value: 15, color: "#0F5D3E" },
  { name: "Iron Only", value: 12, color: "#5CB88A" },
];

const recentOrders = [
  { id: "DB-1045", customer: "Nurul Ain", items: "4 Shirts", service: "Wash + Iron", amount: "RM 28", status: "Pending", time: "10 min" },
  { id: "DB-1044", customer: "Hafiz Rahman", items: "1 Suit", service: "Dry Clean", amount: "RM 20", status: "Washing", time: "1h" },
  { id: "DB-1043", customer: "Ahmad Faizal", items: "3 Shirts, 1 Trouser", service: "Wash + Iron", amount: "RM 35", status: "Ironing", time: "2h" },
  { id: "DB-1042", customer: "Sarah Lim", items: "2 Curtains", service: "Wash", amount: "RM 30", status: "Ready", time: "3h" },
  { id: "DB-1041", customer: "Rohani Mat", items: "Baju Melayu (3)", service: "Wash + Iron", amount: "RM 36", status: "Delivered", time: "5h" },
];

const statusColors: Record<string, { bg: string; color: string }> = {
  "Pending": { bg: "#FFF8EE", color: "#C07A00" },
  "Washing": { bg: "#E8F8F0", color: "#1E8F5A" },
  "Ironing": { bg: "#EEF3FF", color: "#4B73C9" },
  "Ready": { bg: "#F0FFEE", color: "#2B9E3A" },
  "Delivered": { bg: "#F5F0FF", color: "#7B4DC9" },
};

const kpiCards = [
  { label: "Today's Revenue", value: "RM 1,248", change: "+12%", up: true, icon: CreditCard, color: "#1E8F5A", bg: "#E8F8F0" },
  { label: "Today's Orders", value: "38", change: "+5 from yesterday", up: true, icon: Package, color: "#4B73C9", bg: "#EEF3FF" },
  { label: "Pending Orders", value: "7", change: "Needs attention", up: false, icon: Clock, color: "#C07A00", bg: "#FFF8EE" },
  { label: "Ready to Deliver", value: "12", change: "Awaiting courier", up: true, icon: Truck, color: "#7B4DC9", bg: "#F5F0FF" },
  { label: "New Customers", value: "6", change: "+2 today", up: true, icon: Users, color: "#2B9E3A", bg: "#F0FFEE" },
  { label: "Completed Orders", value: "31", change: "Today", up: true, icon: CheckCircle2, color: "#1E8F5A", bg: "#E8F8F0" },
];

export function StaffDashboard() {
  return (
    <StaffLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ background: "linear-gradient(135deg, #1B1B1B, #333)", border: "1px solid rgba(30,143,90,0.3)" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>Monday, 10 Jun 2024</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "white", fontSize: "20px" }}>Good Morning, Siti Aisyah! 👋</h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", marginTop: "2px" }}>7 orders awaiting your review today</p>
          </div>
          <Link to="/staff/orders">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap"
              style={{ background: "#1E8F5A", color: "white" }}>
              <Package size={15} /> Manage Orders <ArrowRight size={14} />
            </button>
          </Link>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {kpiCards.map((k, i) => (
            <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: k.bg }}>
                  <k.icon size={17} color={k.color} />
                </div>
                {k.up ? <TrendingUp size={14} color="#1E8F5A" /> : <TrendingDown size={14} color="#C07A00" />}
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#1B1B1B", fontSize: "22px", lineHeight: 1 }}>{k.value}</div>
              <div style={{ color: "#1B1B1B", fontWeight: 500, fontSize: "12px", marginTop: "4px" }}>{k.label}</div>
              <div style={{ color: k.up ? "#1E8F5A" : "#C07A00", fontSize: "11px", marginTop: "2px" }}>{k.change}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="lg:col-span-2 p-5 rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px" }}>Weekly Revenue</h3>
              <span style={{ fontSize: "12px", color: "#1E8F5A", fontWeight: 600 }}>+18% this month</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E8F5A" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#1E8F5A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7B73" }} axisLine={false} tickLine={false} tickFormatter={v => `RM${v}`} />
                <Tooltip formatter={(v) => [`RM ${v}`, "Revenue"]} contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} />
                <Area type="monotone" dataKey="revenue" stroke="#1E8F5A" fill="url(#revGrad)" strokeWidth={2.5} dot={{ fill: "#1E8F5A", r: 4, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Service Pie */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="p-5 rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px", marginBottom: "4px" }}>Popular Services</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={serviceData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {serviceData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ borderRadius: "10px", border: "none", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5">
              {serviceData.map(s => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    <span style={{ color: "#6B7B73", fontSize: "11px" }}>{s.name}</span>
                  </div>
                  <span style={{ color: "#1B1B1B", fontWeight: 700, fontSize: "11px" }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Orders Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px" }}>Recent Orders</h3>
            <Link to="/staff/orders" style={{ color: "#1E8F5A", fontSize: "13px", fontWeight: 600 }}>View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: "#F9F9F9", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                  {["Order ID", "Customer", "Items", "Service", "Amount", "Status", "Time"].map(h => (
                    <th key={h} className="px-4 py-3 text-left" style={{ color: "#6B7B73", fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o, i) => {
                  const sc = statusColors[o.status] || { bg: "#F0F0F0", color: "#666" };
                  return (
                    <tr key={o.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: i < recentOrders.length - 1 ? "1px solid rgba(0,0,0,0.04)" : "none" }}>
                      <td className="px-4 py-3" style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "13px" }}>{o.id}</td>
                      <td className="px-4 py-3" style={{ color: "#1B1B1B", fontSize: "13px" }}>{o.customer}</td>
                      <td className="px-4 py-3" style={{ color: "#6B7B73", fontSize: "12px" }}>{o.items}</td>
                      <td className="px-4 py-3" style={{ color: "#6B7B73", fontSize: "12px" }}>{o.service}</td>
                      <td className="px-4 py-3" style={{ color: "#1B1B1B", fontWeight: 700, fontSize: "13px" }}>{o.amount}</td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: sc.bg, color: sc.color }}>{o.status}</span>
                      </td>
                      <td className="px-4 py-3" style={{ color: "#6B7B73", fontSize: "12px" }}>{o.time}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </StaffLayout>
  );
}
