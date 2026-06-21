import { useState } from "react";
import { motion } from "motion/react";
import { StaffLayout } from "../StaffLayout";
import { Search, Eye, Star, Package, TrendingUp } from "lucide-react";

const customers = [
  { id: "CU-001", name: "Ahmad Faizal", email: "ahmad@email.com", phone: "012-987 6543", totalOrders: 42, totalSpent: 133, loyaltyPts: 120, tier: "Emas", joinDate: "Mac 2022", lastOrder: "10 Jun 2024" },
  { id: "CU-002", name: "Nurul Ain", email: "nurul@email.com", phone: "012-345 6789", totalOrders: 28, totalSpent: 98, loyaltyPts: 85, tier: "Perak", joinDate: "Jan 2023", lastOrder: "10 Jun 2024" },
  { id: "CU-003", name: "Sarah Lim", email: "sarah@email.com", phone: "016-123 4567", totalOrders: 35, totalSpent: 120, loyaltyPts: 110, tier: "Emas", joinDate: "Jun 2022", lastOrder: "9 Jun 2024" },
  { id: "CU-004", name: "Kumar Selvam", email: "kumar@email.com", phone: "017-890 1234", totalOrders: 15, totalSpent: 54, loyaltyPts: 42, tier: "Biasa", joinDate: "Nov 2023", lastOrder: "8 Jun 2024" },
  { id: "CU-005", name: "Rohani Mat", email: "rohani@email.com", phone: "013-456 7890", totalOrders: 22, totalSpent: 78, loyaltyPts: 68, tier: "Perak", joinDate: "Sep 2022", lastOrder: "9 Jun 2024" },
  { id: "CU-006", name: "Hafiz Rahman", email: "hafiz@email.com", phone: "011-234 5678", totalOrders: 8, totalSpent: 32, loyaltyPts: 20, tier: "Biasa", joinDate: "Feb 2024", lastOrder: "10 Jun 2024" },
  { id: "CU-007", name: "Melissa Ong", email: "melissa@email.com", phone: "014-567 8901", totalOrders: 67, totalSpent: 245, loyaltyPts: 280, tier: "Platinum", joinDate: "Jan 2021", lastOrder: "8 Jun 2024" },
];

const tierStyle: Record<string, { bg: string; color: string }> = {
  "Platinum": { bg: "#F5F0FF", color: "#7B4DC9" },
  "Emas": { bg: "#FFFBEA", color: "#B8860B" },
  "Perak": { bg: "#F0F4FF", color: "#4B73C9" },
  "Biasa": { bg: "#F0F0F0", color: "#666" },
};

export function CustomerManagement() {
  const [search, setSearch] = useState("");
  const [filterTier, setFilterTier] = useState("Semua");
  const [selected, setSelected] = useState<typeof customers[0] | null>(null);

  const filtered = customers.filter(c =>
    (filterTier === "Semua" || c.tier === filterTier) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <StaffLayout title="Customer Management">
      <div className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Customers", value: customers.length.toString(), icon: "👥" },
            { label: "Active Customers", value: "5", icon: "✅" },
            { label: "Platinum Members", value: "1", icon: "💎" },
            { label: "New Customers (Jun)", value: "6", icon: "🆕" },
          ].map(s => (
            <div key={s.label} className="p-4 rounded-2xl" style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)" }}>
              <div style={{ fontSize: "24px", marginBottom: "6px" }}>{s.icon}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#1B1B1B", fontSize: "22px" }}>{s.value}</div>
              <div style={{ color: "#6B7B73", fontSize: "12px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl flex-1" style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)" }}>
            <Search size={15} color="#6B7B73" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email..."
              style={{ background: "transparent", border: "none", outline: "none", fontSize: "14px", flex: 1 }} />
          </div>
          <div className="flex gap-2">
            {["Semua", "Platinum", "Emas", "Perak", "Biasa"].map(t => (
              <button key={t} onClick={() => setFilterTier(t)}
                className="px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all"
                style={{ background: filterTier === t ? "#1B1B1B" : "white", color: filterTier === t ? "white" : "#6B7B73", border: "1px solid rgba(0,0,0,0.1)" }}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Customer Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c, i) => {
            const ts = tierStyle[c.tier];
            return (
              <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="p-5 rounded-2xl cursor-pointer transition-all"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
                onClick={() => setSelected(c)}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
                      {c.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "14px" }}>{c.name}</div>
                      <div style={{ color: "#6B7B73", fontSize: "12px" }}>{c.email}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: ts.bg, color: ts.color }}>{c.tier}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 rounded-xl text-center" style={{ background: "#F9F9F9" }}>
                    <div style={{ fontWeight: 800, color: "#1B1B1B", fontSize: "16px" }}>{c.totalOrders}</div>
                    <div style={{ color: "#6B7B73", fontSize: "10px" }}>Orders</div>
                  </div>
                  <div className="p-2 rounded-xl text-center" style={{ background: "#F9F9F9" }}>
                    <div style={{ fontWeight: 800, color: "#1E8F5A", fontSize: "15px" }}>RM{c.totalSpent}</div>
                    <div style={{ color: "#6B7B73", fontSize: "10px" }}>Spent</div>
                  </div>
                  <div className="p-2 rounded-xl text-center" style={{ background: "#F9F9F9" }}>
                    <div style={{ fontWeight: 800, color: "#B8860B", fontSize: "16px" }}>{c.loyaltyPts}</div>
                    <div style={{ color: "#6B7B73", fontSize: "10px" }}>Points</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span style={{ color: "#6B7B73", fontSize: "11px" }}>Member since {c.joinDate}</span>
                  <button className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#1E8F5A" }}>
                    <Eye size={12} /> View
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detail Drawer */}
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-end p-4"
            style={{ background: "rgba(0,0,0,0.4)" }}
            onClick={() => setSelected(null)}>
            <motion.div initial={{ x: 400 }} animate={{ x: 0 }}
              className="w-full max-w-sm h-full rounded-3xl p-6 overflow-y-auto"
              style={{ background: "white" }}
              onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
                  {selected.name[0]}
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "18px" }}>{selected.name}</h3>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: tierStyle[selected.tier].bg, color: tierStyle[selected.tier].color }}>{selected.tier}</span>
                </div>
              </div>
              {[
                { label: "Email", value: selected.email },
                { label: "Phone", value: selected.phone },
                { label: "Member Since", value: selected.joinDate },
                { label: "Last Order", value: selected.lastOrder },
                { label: "Total Orders", value: selected.totalOrders.toString() },
                { label: "Total Spent", value: `RM ${selected.totalSpent}` },
                { label: "Loyalty Points", value: `${selected.loyaltyPts} pts` },
              ].map(r => (
                <div key={r.label} className="flex justify-between py-3" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <span style={{ color: "#6B7B73", fontSize: "13px" }}>{r.label}</span>
                  <span style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px" }}>{r.value}</span>
                </div>
              ))}
              <button onClick={() => setSelected(null)} className="w-full mt-4 py-3 rounded-2xl font-semibold text-white"
                style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </StaffLayout>
  );
}
