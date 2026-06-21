import { useState } from "react";
import { motion } from "motion/react";
import { StaffLayout } from "../StaffLayout";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

const revenueMonthly = [
  { month: "Jan", revenue: 8200, orders: 82 },
  { month: "Feb", revenue: 9400, orders: 94 },
  { month: "Mar", revenue: 7800, orders: 78 },
  { month: "Apr", revenue: 11200, orders: 112 },
  { month: "May", revenue: 10500, orders: 105 },
  { month: "Jun", revenue: 13800, orders: 138 },
];

const customerGrowth = [
  { month: "Jan", customers: 120 },
  { month: "Feb", customers: 145 },
  { month: "Mar", customers: 158 },
  { month: "Apr", customers: 182 },
  { month: "May", customers: 210 },
  { month: "Jun", customers: 248 },
];

const popularServices = [
  { name: "Wash + Iron", orders: 890, revenue: 7120, color: "#1E8F5A" },
  { name: "Wash Only", orders: 540, revenue: 2700, color: "#AEE8C4" },
  { name: "Dry Cleaning", orders: 280, revenue: 4200, color: "#0F5D3E" },
  { name: "Iron Only", orders: 190, revenue: 570, color: "#5CB88A" },
];

const weeklyOrders = [
  { day: "Mon", orders: 38 },
  { day: "Tue", orders: 28 },
  { day: "Wed", orders: 45 },
  { day: "Thu", orders: 42 },
  { day: "Fri", orders: 58 },
  { day: "Sat", orders: 72 },
  { day: "Sun", orders: 25 },
];

const kpis = [
  { label: "Total Revenue (Jun)", value: "RM 13,800", change: "+31%", up: true },
  { label: "Total Orders (Jun)", value: "138", change: "+24%", up: true },
  { label: "Average Order Value", value: "RM 100", change: "+6%", up: true },
  { label: "Delivery Rate", value: "94%", change: "+2%", up: true },
  { label: "Customer Satisfaction", value: "4.8 ⭐", change: "+0.1", up: true },
  { label: "New Customers (Jun)", value: "38", change: "+18%", up: true },
];

export function ReportsAnalytics() {
  const [period, setPeriod] = useState("Monthly");

  return (
    <StaffLayout title="Reports & Analytics">
      <div className="space-y-6">
        {/* Period Selector */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {["Weekly", "Monthly", "Yearly"].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className="px-4 py-2 rounded-xl font-medium text-sm transition-all"
                style={{ background: period === p ? "#1B1B1B" : "white", color: period === p ? "white" : "#6B7B73", border: "1px solid rgba(0,0,0,0.1)" }}>
                {p}
              </button>
            ))}
          </div>
          <span style={{ color: "#6B7B73", fontSize: "13px" }}>Jun 2024</span>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {kpis.map((k, i) => (
            <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="p-5 rounded-2xl"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-2">
                <span style={{ color: "#6B7B73", fontSize: "12px" }}>{k.label}</span>
                <div className="flex items-center gap-1" style={{ color: k.up ? "#1E8F5A" : "#d4183d" }}>
                  {k.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  <span style={{ fontSize: "11px", fontWeight: 700 }}>{k.change}</span>
                </div>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#1B1B1B", fontSize: "22px" }}>{k.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="lg:col-span-2 p-5 rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px" }}>Monthly Revenue & Orders</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full" style={{ background: "#1E8F5A" }} /><span style={{ fontSize: "11px", color: "#6B7B73" }}>Revenue</span></div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueMonthly}>
                <defs>
                  <linearGradient id="revGradReport" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E8F5A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#1E8F5A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7B73" }} axisLine={false} tickLine={false} tickFormatter={v => `RM${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => [`RM ${v}`, "Revenue"]} contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px" }} />
                <Area type="monotone" dataKey="revenue" stroke="#1E8F5A" fill="url(#revGradReport)" strokeWidth={2.5} dot={{ fill: "#1E8F5A", r: 4, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Customer Growth */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="p-5 rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px", marginBottom: "16px" }}>Customer Growth</h3>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={customerGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", fontSize: "12px" }} />
                <Line type="monotone" dataKey="customers" stroke="#4B73C9" strokeWidth={2.5} dot={{ fill: "#4B73C9", r: 4, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-3 p-3 rounded-xl" style={{ background: "#EEF3FF" }}>
              <div style={{ color: "#4B73C9", fontWeight: 700, fontSize: "18px" }}>248</div>
              <div style={{ color: "#6B7B73", fontSize: "12px" }}>Customers this month (+38 new)</div>
            </div>
          </motion.div>
        </div>

        {/* Popular Services & Weekly Orders */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Popular Services */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="p-5 rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px", marginBottom: "16px" }}>Most Popular Services</h3>
            <div className="space-y-4">
              {popularServices.map(s => (
                <div key={s.name}>
                  <div className="flex justify-between mb-1.5">
                    <span style={{ color: "#1B1B1B", fontSize: "13px", fontWeight: 600 }}>{s.name}</span>
                    <div className="flex gap-3">
                      <span style={{ color: "#6B7B73", fontSize: "12px" }}>{s.orders} orders</span>
                      <span style={{ color: "#1E8F5A", fontWeight: 700, fontSize: "12px" }}>RM {s.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "#F0F0F0" }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${(s.orders / 890) * 100}%` }} transition={{ duration: 1, delay: 0.6 }}
                      className="h-full rounded-full" style={{ background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Weekly Orders */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="p-5 rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "15px", marginBottom: "16px" }}>Weekly Orders</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyOrders}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7B73" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", fontSize: "12px" }} />
                <Bar dataKey="orders" fill="#1E8F5A" radius={[6, 6, 0, 0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Export Button */}
        <div className="flex justify-end">
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm" style={{ background: "#1B1B1B", color: "white" }}>
            📊 Export PDF Report
          </button>
        </div>
      </div>
    </StaffLayout>
  );
}
