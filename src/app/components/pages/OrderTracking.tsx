import { useState } from "react";
import { motion } from "motion/react";
import { DashboardLayout } from "../DashboardLayout";
import { Package, CheckCircle2, Truck, Star } from "lucide-react";

const orders = [
  {
    id: "DB-1042",
    items: "3 Kemeja, 1 Seluar",
    service: "Cuci + Setrika",
    date: "10 Jun 2024",
    amount: "RM 31",
    currentStep: 3,
  },
  {
    id: "DB-1039",
    items: "2 Baju Melayu",
    service: "Cuci + Setrika",
    date: "9 Jun 2024",
    amount: "RM 24",
    currentStep: 2,
  },
];

const timelineSteps = [
  { label: "Pesanan Diterima", icon: "📋", desc: "Pesanan anda telah disahkan" },
  { label: "Penghantaran Dijadual", icon: "🚗", desc: "Pemandu sedang menuju ke lokasi anda" },
  { label: "Sedang Dicuci", icon: "🫧", desc: "Pakaian anda sedang diproses" },
  { label: "Disetrika", icon: "♨️", desc: "Pakaian sedang disetrika" },
  { label: "Siap", icon: "✅", desc: "Pakaian anda siap" },
  { label: "Dalam Penghantaran", icon: "🚚", desc: "Pemandu sedang menghantar ke alamat anda" },
  { label: "Selesai", icon: "🎉", desc: "Terima kasih! Jumpa lagi." },
];

export function OrderTracking() {
  const [selectedOrder, setSelectedOrder] = useState(orders[0]);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <DashboardLayout title="Jejak Pesanan">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Order List */}
        <div className="lg:col-span-1 space-y-3">
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "12px" }}>Pesanan Aktif</h3>
          {orders.map(order => (
            <motion.div
              key={order.id}
              whileHover={{ scale: 1.01 }}
              onClick={() => setSelectedOrder(order)}
              className="p-4 rounded-2xl cursor-pointer transition-all"
              style={{
                background: selectedOrder.id === order.id ? "#F0F7F3" : "white",
                border: `2px solid ${selectedOrder.id === order.id ? "#1E8F5A" : "rgba(30,143,90,0.1)"}`,
                boxShadow: "0 2px 12px rgba(15,93,62,0.06)"
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", fontSize: "15px" }}>{order.id}</span>
                <span style={{ color: "#1E8F5A", fontWeight: 700, fontSize: "14px" }}>{order.amount}</span>
              </div>
              <div style={{ color: "#6B7B73", fontSize: "12px" }}>{order.items}</div>
              <div style={{ color: "#6B7B73", fontSize: "12px" }}>{order.service}</div>
              <div className="mt-2 flex items-center justify-between">
                <span style={{ fontSize: "11px", color: "#6B7B73" }}>{order.date}</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "#E8F8F0", color: "#1E8F5A" }}>
                  {timelineSteps[order.currentStep]?.label}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Progress Bar */}
          <div className="p-4 rounded-2xl" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)" }}>
            <div style={{ fontWeight: 600, color: "#0F5D3E", fontSize: "14px", marginBottom: "8px" }}>Kemajuan</div>
            <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: "#F0F7F3" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((selectedOrder.currentStep + 1) / timelineSteps.length) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #1E8F5A, #AEE8C4)" }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span style={{ fontSize: "11px", color: "#6B7B73" }}>Mulai</span>
              <span style={{ fontSize: "11px", color: "#1E8F5A", fontWeight: 600 }}>{Math.round(((selectedOrder.currentStep + 1) / timelineSteps.length) * 100)}%</span>
              <span style={{ fontSize: "11px", color: "#6B7B73" }}>Selesai</span>
            </div>
          </div>
        </div>

        {/* Timeline Detail */}
        <div className="lg:col-span-2">
          <div className="p-6 rounded-3xl" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", fontSize: "18px" }}>Pesanan {selectedOrder.id}</h3>
                <p style={{ color: "#6B7B73", fontSize: "13px" }}>{selectedOrder.items} · {selectedOrder.service}</p>
              </div>
              <div className="px-4 py-2 rounded-xl" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
                <span style={{ color: "white", fontWeight: 700, fontSize: "15px" }}>{selectedOrder.amount}</span>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-0">
              {timelineSteps.map((step, idx) => {
                const isCompleted = idx <= selectedOrder.currentStep;
                const isActive = idx === selectedOrder.currentStep;
                const isFuture = idx > selectedOrder.currentStep;

                return (
                  <div key={step.label} className="flex gap-4">
                    {/* Line and dot */}
                    <div className="flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg"
                        style={{
                          background: isActive
                            ? "linear-gradient(135deg, #1E8F5A, #0F5D3E)"
                            : isCompleted
                            ? "#E8F8F0"
                            : "#F0F7F3",
                          border: isActive ? "3px solid rgba(30,143,90,0.3)" : isCompleted ? "2px solid #1E8F5A" : "2px solid rgba(30,143,90,0.15)",
                          boxShadow: isActive ? "0 0 0 6px rgba(30,143,90,0.12)" : "none",
                        }}
                      >
                        {isActive ? (
                          <motion.span animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
                            {step.icon}
                          </motion.span>
                        ) : isCompleted ? (
                          <CheckCircle2 size={18} color="#1E8F5A" />
                        ) : (
                          <span style={{ opacity: 0.4 }}>{step.icon}</span>
                        )}
                      </motion.div>
                      {idx < timelineSteps.length - 1 && (
                        <div className="w-0.5 h-10 my-1" style={{ background: isCompleted ? "#AEE8C4" : "#E0EDE7" }} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pt-2 pb-6">
                      <div style={{
                        fontWeight: isActive ? 700 : isCompleted ? 600 : 400,
                        color: isActive ? "#0F5D3E" : isCompleted ? "#1B1B1B" : "#B0B8B4",
                        fontSize: "15px"
                      }}>
                        {step.label}
                        {isActive && (
                          <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                            className="ml-2 text-xs px-2 py-0.5 rounded-full"
                            style={{ background: "#1E8F5A", color: "white" }}>
                            AKTIF
                          </motion.span>
                        )}
                      </div>
                      <div style={{ color: isActive ? "#6B7B73" : "#A0A8A4", fontSize: "13px", marginTop: "2px" }}>{step.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rate Order (if completed) */}
            {selectedOrder.currentStep === 6 && (
              <div className="mt-4 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #FFF8EE, #FFE8B8)" }}>
                {ratings[selectedOrder.id] ? (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <div style={{ fontSize: "28px", marginBottom: "4px" }}>🎉</div>
                    <p style={{ color: "#7A5200", fontWeight: 700, fontSize: "14px" }}>Terima kasih atas ulasan anda!</p>
                    <div className="flex gap-1 justify-center mt-2">
                      {[1, 2, 3, 4, 5].map(n => (
                        <Star key={n} size={20} color="#F0B429" fill={n <= ratings[selectedOrder.id] ? "#F0B429" : "none"} />
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <p style={{ color: "#7A5200", fontWeight: 600, marginBottom: "8px" }}>Beri Penilaian</p>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(n => (
                        <button
                          key={n}
                          onClick={() => setRatings(r => ({ ...r, [selectedOrder.id]: n }))}
                          onMouseEnter={() => setHoverRating(n)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="transition-transform hover:scale-125"
                        >
                          <Star
                            size={28}
                            color="#F0B429"
                            fill={n <= (hoverRating || 0) ? "#F0B429" : "none"}
                          />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Estimated */}
            <div className="mt-4 flex items-center gap-3 p-4 rounded-2xl" style={{ background: "#F0F7F3" }}>
              <Truck size={20} color="#1E8F5A" />
              <div>
                <div style={{ fontWeight: 600, color: "#0F5D3E", fontSize: "14px" }}>Anggaran Siap</div>
                <div style={{ color: "#6B7B73", fontSize: "13px" }}>Hari ini, 5:00 PM — 10 Jun 2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
