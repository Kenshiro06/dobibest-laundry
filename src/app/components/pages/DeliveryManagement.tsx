import { useState } from "react";
import { motion } from "motion/react";
import { StaffLayout } from "../StaffLayout";
import { Truck, MapPin, CheckCircle2, Clock, User } from "lucide-react";

const deliveries = [
  { id: "DLV-001", orderId: "DB-1045", customer: "Nurul Ain", address: "No. 12, Jalan Damai 3, KL", type: "Pickup", driver: "Azri Hamdan", status: "In Transit", time: "Today 2:30 PM", phone: "012-345 6789" },
  { id: "DLV-002", orderId: "DB-1044", customer: "Hafiz Rahman", address: "Jalan Ampang, KL", type: "Delivery", driver: "Rahman Ali", status: "Pending", time: "Today 4:00 PM", phone: "011-234 5678" },
  { id: "DLV-003", orderId: "DB-1042", customer: "Sarah Lim", address: "Bangsar, KL", type: "Delivery", driver: "Azri Hamdan", status: "Completed", time: "Today 12:30 PM", phone: "016-123 4567" },
  { id: "DLV-004", orderId: "DB-1043", customer: "Ahmad Faizal", address: "Cheras, KL", type: "Delivery", driver: "Unassigned", status: "Scheduled", time: "Today 5:00 PM", phone: "012-987 6543" },
];

const drivers = [
  { name: "Azri Hamdan", status: "Active", deliveries: 4, rating: 4.9 },
  { name: "Rahman Ali", status: "Active", deliveries: 2, rating: 4.7 },
  { name: "Faris Yusoff", status: "Off Duty", deliveries: 0, rating: 4.8 },
];

const deliveryStatusStyle: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  "In Transit": { bg: "#EEF3FF", color: "#4B73C9", icon: <Truck size={14} color="#4B73C9" /> },
  "Pending": { bg: "#FFF8EE", color: "#C07A00", icon: <Clock size={14} color="#C07A00" /> },
  "Completed": { bg: "#E8F8F0", color: "#1E8F5A", icon: <CheckCircle2 size={14} color="#1E8F5A" /> },
  "Scheduled": { bg: "#F0F7F3", color: "#6B7B73", icon: <Clock size={14} color="#6B7B73" /> },
};

export function DeliveryManagement() {
  const [activeTab, setActiveTab] = useState("delivery");

  return (
    <StaffLayout title="Delivery Management">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Deliveries Today", value: "12", icon: "🚚", color: "#4B73C9", bg: "#EEF3FF" },
            { label: "In Transit", value: "3", icon: "⚡", color: "#C07A00", bg: "#FFF8EE" },
            { label: "Completed Today", value: "8", icon: "✅", color: "#1E8F5A", bg: "#E8F8F0" },
            { label: "Active Drivers", value: "2", icon: "🧑‍✈️", color: "#7B4DC9", bg: "#F5F0FF" },
          ].map(s => (
            <div key={s.label} className="p-4 rounded-2xl" style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)" }}>
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: "22px" }}>{s.icon}</span>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: s.color, fontSize: "24px" }}>{s.value}</div>
              <div style={{ color: "#6B7B73", fontSize: "12px", marginTop: "2px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[{ id: "delivery", label: "Deliveries" }, { id: "drivers", label: "Drivers" }].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm transition-all"
              style={{ background: activeTab === t.id ? "#1B1B1B" : "white", color: activeTab === t.id ? "white" : "#6B7B73", border: "1px solid rgba(0,0,0,0.1)" }}>
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === "delivery" && (
          <div className="space-y-3">
            {deliveries.map((d, i) => {
              const ds = deliveryStatusStyle[d.status];
              return (
                <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="p-5 rounded-2xl"
                  style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: d.type === "Delivery" ? "#EEF3FF" : "#F0F7F3" }}>
                        {d.type === "Delivery" ? <Truck size={20} color="#4B73C9" /> : <MapPin size={20} color="#1E8F5A" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "14px" }}>{d.orderId}</span>
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: d.type === "Delivery" ? "#EEF3FF" : "#F0F7F3", color: d.type === "Delivery" ? "#4B73C9" : "#1E8F5A" }}>{d.type}</span>
                        </div>
                        <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px" }}>{d.customer}</div>
                        <div className="flex items-center gap-1 mt-1" style={{ color: "#6B7B73", fontSize: "12px" }}>
                          <MapPin size={11} /> {d.address}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: ds.bg }}>
                        {ds.icon}
                        <span style={{ color: ds.color, fontWeight: 600, fontSize: "12px" }}>{d.status}</span>
                      </div>
                      <div style={{ color: "#6B7B73", fontSize: "12px" }}>{d.time}</div>
                      <div className="flex items-center gap-1" style={{ color: "#6B7B73", fontSize: "12px" }}>
                        <User size={12} /> {d.driver}
                      </div>
                    </div>
                  </div>
                  {/* Timeline mini */}
                  <div className="mt-4 flex items-center gap-0">
                    {["Scheduled", "In Transit", "Completed"].map((step, idx) => {
                      const stepOrder = ["Scheduled", "In Transit", "Completed"];
                      const stepIdx = stepOrder.indexOf(step);
                      const done = d.status === "Completed" ? true : stepIdx <= stepOrder.indexOf(d.status === "In Transit" ? "In Transit" : "Scheduled");
                      return (
                        <div key={step} className="flex items-center" style={{ flex: 1 }}>
                          <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: done ? "#1E8F5A" : "#E0EDE7", border: "2px solid " + (done ? "#1E8F5A" : "#E0EDE7") }} />
                          {idx < 2 && <div className="flex-1 h-0.5" style={{ background: done ? "#AEE8C4" : "#E0EDE7" }} />}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {activeTab === "drivers" && (
          <div className="grid sm:grid-cols-3 gap-4">
            {drivers.map((driver, i) => (
              <motion.div key={driver.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl"
                style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white" style={{ background: "linear-gradient(135deg, #1B1B1B, #333)" }}>
                    {driver.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "14px" }}>{driver.name}</div>
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: driver.status === "Active" ? "#E8F8F0" : "#F0F0F0", color: driver.status === "Active" ? "#1E8F5A" : "#666" }}>{driver.status}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "#F9F9F9" }}>
                    <div style={{ fontWeight: 800, color: "#1B1B1B", fontSize: "18px" }}>{driver.deliveries}</div>
                    <div style={{ color: "#6B7B73", fontSize: "11px" }}>Deliveries</div>
                  </div>
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "#F9F9F9" }}>
                    <div style={{ fontWeight: 800, color: "#B8860B", fontSize: "18px" }}>⭐ {driver.rating}</div>
                    <div style={{ color: "#6B7B73", fontSize: "11px" }}>Rating</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </StaffLayout>
  );
}
