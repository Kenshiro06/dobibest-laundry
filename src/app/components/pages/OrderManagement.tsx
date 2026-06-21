import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StaffLayout } from "../StaffLayout";
import { Search, Eye, CheckCircle2, ChevronDown, X, Clock, Package, CreditCard, AlertCircle, CheckCircle, DollarSign } from "lucide-react";

const ordersData = [
  { id: "DB-1045", customer: "Nurul Ain", phone: "012-345 6789", email: "nurul@email.com", items: "4 Shirts", service: "Wash + Iron", price: 28, status: "Pending", payment: "Unpaid", date: "10 Jun 2024", time: "10:30 AM", delivery: "Delivery", address: "No. 12, Jalan Damai 3, Taman Mulia, KL" },
  { id: "DB-1044", customer: "Hafiz Rahman", phone: "011-234 5678", email: "hafiz@email.com", items: "1 Suit", service: "Dry Clean", price: 20, status: "Washing", payment: "Paid", date: "10 Jun 2024", time: "9:00 AM", delivery: "Pickup", address: "-" },
  { id: "DB-1043", customer: "Ahmad Faizal", phone: "012-987 6543", email: "ahmad@email.com", items: "3 Shirts, 1 Trouser", service: "Wash + Iron", price: 35, status: "Ironing", payment: "Paid", date: "10 Jun 2024", time: "8:00 AM", delivery: "Delivery", address: "No. 45, Jalan Sentosa, Bangsar" },
  { id: "DB-1042", customer: "Sarah Lim", phone: "016-123 4567", email: "sarah@email.com", items: "2 Curtains", service: "Wash", price: 30, status: "Ready", payment: "Unpaid", date: "9 Jun 2024", time: "2:00 PM", delivery: "Pickup", address: "-" },
  { id: "DB-1041", customer: "Rohani Mat", phone: "013-456 7890", email: "rohani@email.com", items: "Baju Melayu (3)", service: "Wash + Iron", price: 36, status: "Delivered", payment: "Paid", date: "9 Jun 2024", time: "11:00 AM", delivery: "Delivery", address: "No. 78, Taman Suria, Shah Alam" },
  { id: "DB-1040", customer: "Kumar Selvam", phone: "017-890 1234", email: "kumar@email.com", items: "5 Shirts, 2 Trousers", service: "Wash + Iron", price: 53, status: "Completed", payment: "Paid", date: "8 Jun 2024", time: "3:00 PM", delivery: "Pickup", address: "-" },
  { id: "DB-1039", customer: "Melissa Ong", phone: "014-567 8901", email: "melissa@email.com", items: "1 Dress", service: "Dry Clean", price: 15, status: "Completed", payment: "Paid", date: "8 Jun 2024", time: "1:00 PM", delivery: "Delivery", address: "No. 23, Jalan Ampang, KL" },
  { id: "DB-1038", customer: "Amir Hassan", phone: "019-345 6789", email: "amir@email.com", items: "2 Trousers, 3 Shirts", service: "Wash + Iron", price: 40, status: "Pending", payment: "Unpaid", date: "10 Jun 2024", time: "11:00 AM", delivery: "Pickup", address: "-" },
];

const statusList = ["All", "Pending", "Washing", "Ironing", "Ready", "Delivered", "Completed"];
const statusColors: Record<string, { bg: string; color: string }> = {
  "Pending":   { bg: "#FFF8EE", color: "#C07A00" },
  "Washing":   { bg: "#E8F8F0", color: "#1E8F5A" },
  "Ironing":   { bg: "#EEF3FF", color: "#4B73C9" },
  "Ready":     { bg: "#F0FFEE", color: "#2B9E3A" },
  "Delivered": { bg: "#F5F0FF", color: "#7B4DC9" },
  "Completed": { bg: "#F0F0F0", color: "#666" },
};

const nextStatus: Record<string, string> = {
  "Pending":   "Washing",
  "Washing":   "Ironing",
  "Ironing":   "Ready",
  "Ready":     "Delivered",
  "Delivered": "Completed",
};

export function OrderManagement() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPayment, setFilterPayment] = useState("All");
  const [orderList, setOrderList] = useState(ordersData);
  const [selectedOrder, setSelectedOrder] = useState<typeof ordersData[0] | null>(null);
  const [showStatusHistory, setShowStatusHistory] = useState(false);

  const filtered = orderList.filter(o =>
    (filterStatus === "All" || o.status === filterStatus) &&
    (filterPayment === "All" || o.payment === filterPayment) &&
    (o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()))
  );

  const stats = {
    total: orderList.length,
    pending: orderList.filter(o => o.status === "Pending").length,
    unpaid: orderList.filter(o => o.payment === "Unpaid").length,
    completed: orderList.filter(o => o.status === "Completed").length,
    totalRevenue: orderList.filter(o => o.payment === "Paid").reduce((sum, o) => sum + o.price, 0),
  };

  const updateStatus = (id: string) => {
    setOrderList(list => list.map(o => {
      if (o.id !== id) return o;
      const next = nextStatus[o.status];
      if (!next) return o;
      return { ...o, status: next };
    }));
    if (selectedOrder && selectedOrder.id === id) {
      const next = nextStatus[selectedOrder.status];
      if (next) setSelectedOrder({ ...selectedOrder, status: next });
    }
  };

  const togglePayment = (id: string) => {
    setOrderList(list => list.map(o => {
      if (o.id !== id) return o;
      return { ...o, payment: o.payment === "Paid" ? "Unpaid" : "Paid" };
    }));
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder({ ...selectedOrder, payment: selectedOrder.payment === "Paid" ? "Unpaid" : "Paid" });
    }
  };

  const statusHistory = [
    { status: "Order Received", time: "10 Jun 2024, 10:30 AM", completed: true },
    { status: "Pickup Scheduled", time: "10 Jun 2024, 11:00 AM", completed: selectedOrder && selectedOrder.status !== "Pending" },
    { status: "Being Washed", time: "10 Jun 2024, 2:00 PM", completed: selectedOrder && !["Pending"].includes(selectedOrder.status) },
    { status: "Ironing", time: selectedOrder?.status === "Ironing" || selectedOrder?.status === "Ready" || selectedOrder?.status === "Delivered" || selectedOrder?.status === "Completed" ? "10 Jun 2024, 4:30 PM" : "-", completed: selectedOrder && ["Ironing", "Ready", "Delivered", "Completed"].includes(selectedOrder.status) },
    { status: "Ready", time: selectedOrder?.status === "Ready" || selectedOrder?.status === "Delivered" || selectedOrder?.status === "Completed" ? "10 Jun 2024, 5:00 PM" : "-", completed: selectedOrder && ["Ready", "Delivered", "Completed"].includes(selectedOrder.status) },
    { status: "Out for Delivery", time: selectedOrder?.status === "Delivered" || selectedOrder?.status === "Completed" ? "10 Jun 2024, 6:00 PM" : "-", completed: selectedOrder && ["Delivered", "Completed"].includes(selectedOrder.status) },
    { status: "Completed", time: selectedOrder?.status === "Completed" ? "10 Jun 2024, 7:00 PM" : "-", completed: selectedOrder?.status === "Completed" },
  ];

  return (
    <StaffLayout title="Order Management">
      <div className="space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { label: "Total Orders", value: stats.total, icon: Package, color: "#4B73C9", bg: "#EEF3FF" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "#C07A00", bg: "#FFF8EE" },
            { label: "Unpaid", value: stats.unpaid, icon: AlertCircle, color: "#d4183d", bg: "#FFF0F3" },
            { label: "Completed", value: stats.completed, icon: CheckCircle, color: "#1E8F5A", bg: "#E8F8F0" },
            { label: "Revenue", value: `RM ${stats.totalRevenue}`, icon: DollarSign, color: "#1E8F5A", bg: "#E8F8F0" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="p-4 rounded-2xl"
              style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                  <stat.icon size={15} color={stat.color} />
                </div>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#1B1B1B", fontSize: "20px", lineHeight: 1 }}>{stat.value}</div>
              <div style={{ color: "#6B7B73", fontSize: "11px", marginTop: "2px" }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)" }}>
            <Search size={15} color="#6B7B73" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order ID or customer name..."
              style={{ background: "transparent", border: "none", outline: "none", fontSize: "14px", flex: 1 }} />
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
              <span style={{ fontSize: "11px", color: "#6B7B73", fontWeight: 700, alignSelf: "center", marginRight: "4px", whiteSpace: "nowrap" }}>STATUS:</span>
              {statusList.map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className="px-3 py-1.5 rounded-xl font-medium text-xs whitespace-nowrap flex-shrink-0 transition-all"
                  style={{ background: filterStatus === s ? "#1B1B1B" : "white", color: filterStatus === s ? "white" : "#6B7B73", border: "1px solid rgba(0,0,0,0.1)" }}>
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <span style={{ fontSize: "11px", color: "#6B7B73", fontWeight: 700, alignSelf: "center", marginRight: "4px", whiteSpace: "nowrap" }}>PAYMENT:</span>
              {["All", "Paid", "Unpaid"].map(p => (
                <button key={p} onClick={() => setFilterPayment(p)}
                  className="px-3 py-1.5 rounded-xl font-medium text-xs whitespace-nowrap flex-shrink-0 transition-all"
                  style={{ background: filterPayment === p ? "#1E8F5A" : "white", color: filterPayment === p ? "white" : "#6B7B73", border: "1px solid rgba(0,0,0,0.1)" }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: "#1B1B1B" }}>
                  {["Order ID", "Customer", "Items", "Service", "Price", "Status", "Payment", "Date", "Actions"].map(h => (
                    <th key={h} className="px-4 py-3 text-left" style={{ color: "rgba(255,255,255,0.7)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o, i) => {
                  const sc = statusColors[o.status] || { bg: "#F0F0F0", color: "#666" };
                  const next = nextStatus[o.status];
                  return (
                    <tr key={o.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: i < filtered.length - 1 ? "1px solid rgba(0,0,0,0.04)" : "none" }}>
                      <td className="px-4 py-3" style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "13px", whiteSpace: "nowrap" }}>{o.id}</td>
                      <td className="px-4 py-3">
                        <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "13px" }}>{o.customer}</div>
                        <div style={{ color: "#6B7B73", fontSize: "11px" }}>{o.phone}</div>
                      </td>
                      <td className="px-4 py-3" style={{ color: "#6B7B73", fontSize: "12px", whiteSpace: "nowrap" }}>{o.items}</td>
                      <td className="px-4 py-3" style={{ color: "#6B7B73", fontSize: "12px", whiteSpace: "nowrap" }}>{o.service}</td>
                      <td className="px-4 py-3" style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "13px", whiteSpace: "nowrap" }}>RM {o.price}</td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap" style={{ background: sc.bg, color: sc.color }}>{o.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                          style={{ background: o.payment === "Paid" ? "#E8F8F0" : "#FFF8EE", color: o.payment === "Paid" ? "#1E8F5A" : "#C07A00" }}>
                          {o.payment}
                        </span>
                      </td>
                      <td className="px-4 py-3" style={{ color: "#6B7B73", fontSize: "12px", whiteSpace: "nowrap" }}>{o.date}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => setSelectedOrder(o)} className="p-1.5 rounded-lg transition-colors hover:bg-green-50"
                            style={{ background: "#F0F7F3" }}>
                            <Eye size={14} color="#1E8F5A" />
                          </button>
                          {o.payment === "Unpaid" && (
                            <button onClick={() => togglePayment(o.id)}
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all hover:opacity-90"
                              style={{ background: "#1E8F5A", color: "white" }}>
                              <CreditCard size={11} /> Mark Paid
                            </button>
                          )}
                          {next && o.payment === "Paid" && (
                            <button onClick={() => updateStatus(o.id)}
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all hover:opacity-90"
                              style={{ background: "#4B73C9", color: "white" }}>
                              <CheckCircle2 size={11} /> {next}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center">
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>📭</div>
              <p style={{ color: "#6B7B73" }}>No orders found</p>
            </div>
          )}
        </motion.div>

        {/* Enhanced Order Detail Modal */}
        {selectedOrder && (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ background: "rgba(0,0,0,0.6)" }}
              onClick={() => setSelectedOrder(null)}>
              <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-2xl rounded-3xl overflow-hidden"
                style={{ background: "white", maxHeight: "90vh", overflowY: "auto" }}
                onClick={e => e.stopPropagation()}>
                
                {/* Header */}
                <div className="p-6 flex items-center justify-between" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "white", fontSize: "20px", marginBottom: "4px" }}>
                      Order {selectedOrder.id}
                    </h3>
                    <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>{selectedOrder.date} · {selectedOrder.time}</div>
                  </div>
                  <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-xl transition-all hover:bg-white/10">
                    <X size={20} color="white" />
                  </button>
                </div>

                {/* Status & Payment Badges */}
                <div className="px-6 py-4 flex flex-wrap gap-3" style={{ background: "#F9F9F9", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "11px", color: "#6B7B73", fontWeight: 600 }}>STATUS:</span>
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: statusColors[selectedOrder.status]?.bg || "#F0F0F0", color: statusColors[selectedOrder.status]?.color || "#666" }}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: "11px", color: "#6B7B73", fontWeight: 600 }}>PAYMENT:</span>
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold"
                      style={{ background: selectedOrder.payment === "Paid" ? "#E8F8F0" : "#FFF0F3", color: selectedOrder.payment === "Paid" ? "#1E8F5A" : "#d4183d" }}>
                      {selectedOrder.payment}
                    </span>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="p-6" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <h4 style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "14px", marginBottom: "12px" }}>Customer Information</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "4px" }}>Name</div>
                      <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "14px" }}>{selectedOrder.customer}</div>
                    </div>
                    <div>
                      <div style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "4px" }}>Phone</div>
                      <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "14px" }}>{selectedOrder.phone}</div>
                    </div>
                    <div>
                      <div style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "4px" }}>Email</div>
                      <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "14px" }}>{selectedOrder.email}</div>
                    </div>
                    <div>
                      <div style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "4px" }}>Delivery Type</div>
                      <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "14px" }}>{selectedOrder.delivery}</div>
                    </div>
                  </div>
                  {selectedOrder.delivery === "Delivery" && (
                    <div className="mt-4 p-3 rounded-xl" style={{ background: "#F0F7F3" }}>
                      <div style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "4px" }}>Delivery Address</div>
                      <div style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px" }}>{selectedOrder.address}</div>
                    </div>
                  )}
                </div>

                {/* Order Details */}
                <div className="p-6" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <h4 style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "14px", marginBottom: "12px" }}>Order Details</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span style={{ color: "#6B7B73", fontSize: "13px" }}>Items</span>
                      <span style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px" }}>{selectedOrder.items}</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: "#6B7B73", fontSize: "13px" }}>Service</span>
                      <span style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px" }}>{selectedOrder.service}</span>
                    </div>
                    <div className="flex justify-between pt-3" style={{ borderTop: "1px dashed rgba(0,0,0,0.1)" }}>
                      <span style={{ color: "#1B1B1B", fontWeight: 700, fontSize: "15px" }}>Total Price</span>
                      <span style={{ color: "#1E8F5A", fontWeight: 800, fontSize: "18px" }}>RM {selectedOrder.price}</span>
                    </div>
                  </div>
                </div>

                {/* Status History Timeline */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "14px" }}>Status History</h4>
                    <button onClick={() => setShowStatusHistory(!showStatusHistory)} className="text-xs font-semibold flex items-center gap-1" style={{ color: "#1E8F5A" }}>
                      {showStatusHistory ? "Hide" : "View"} <ChevronDown size={12} style={{ transform: showStatusHistory ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
                    </button>
                  </div>
                  <AnimatePresence>
                    {showStatusHistory && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-0">
                        {statusHistory.map((hist, i) => (
                          <div key={hist.status} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                                style={{ background: hist.completed ? "#E8F8F0" : "#F0F0F0", border: `2px solid ${hist.completed ? "#1E8F5A" : "#E0E0E0"}` }}>
                                {hist.completed ? <CheckCircle size={14} color="#1E8F5A" /> : <div className="w-2 h-2 rounded-full" style={{ background: "#C0C0C0" }} />}
                              </div>
                              {i < statusHistory.length - 1 && <div className="w-0.5 h-8 my-1" style={{ background: hist.completed ? "#AEE8C4" : "#E0E0E0" }} />}
                            </div>
                            <div className="pb-6">
                              <div style={{ fontWeight: 600, color: hist.completed ? "#1B1B1B" : "#A0A0A0", fontSize: "13px" }}>{hist.status}</div>
                              <div style={{ color: "#6B7B73", fontSize: "11px", marginTop: "2px" }}>{hist.time}</div>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Actions */}
                <div className="p-6 flex gap-3" style={{ borderTop: "1px solid rgba(0,0,0,0.06)", background: "#F9F9F9" }}>
                  {selectedOrder.payment === "Unpaid" && (
                    <button onClick={() => togglePayment(selectedOrder.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-white transition-all hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontSize: "14px" }}>
                      <CreditCard size={16} /> Mark as Paid
                    </button>
                  )}
                  {nextStatus[selectedOrder.status] && selectedOrder.payment === "Paid" && (
                    <button onClick={() => updateStatus(selectedOrder.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-white transition-all hover:opacity-90"
                      style={{ background: "#4B73C9", fontSize: "14px" }}>
                      <CheckCircle2 size={16} /> Update to: {nextStatus[selectedOrder.status]}
                    </button>
                  )}
                  <button onClick={() => setSelectedOrder(null)}
                    className="px-6 py-3 rounded-2xl font-semibold transition-all hover:bg-gray-200"
                    style={{ background: "white", color: "#6B7B73", border: "1.5px solid rgba(0,0,0,0.1)" }}>
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Old Order Detail Modal */}
        {selectedOrder && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.5)" }}
            onClick={() => setSelectedOrder(null)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md rounded-3xl p-6"
              style={{ background: "white" }}
              onClick={e => e.stopPropagation()}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", fontSize: "18px", marginBottom: "16px" }}>
                Order Details {selectedOrder.id}
              </h3>
              {[
                { label: "Customer", value: selectedOrder.customer },
                { label: "Phone", value: selectedOrder.phone },
                { label: "Items", value: selectedOrder.items },
                { label: "Service", value: selectedOrder.service },
                { label: "Price", value: selectedOrder.price },
                { label: "Status", value: selectedOrder.status },
                { label: "Payment", value: selectedOrder.payment },
                { label: "Date", value: selectedOrder.date },
              ].map(row => (
                <div key={row.label} className="flex justify-between py-2.5" style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                  <span style={{ color: "#6B7B73", fontSize: "13px" }}>{row.label}</span>
                  <span style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "13px" }}>{row.value}</span>
                </div>
              ))}
              <button onClick={() => setSelectedOrder(null)} className="w-full mt-4 py-3 rounded-2xl font-semibold text-white"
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
