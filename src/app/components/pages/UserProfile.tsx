import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { DashboardLayout } from "../DashboardLayout";
import { User, MapPin, Package, Star, Edit3, Check } from "lucide-react";

const orderHistory = [
  { id: "DB-1042", date: "10 Jun 2024", items: "3 Shirts, 1 Trouser", amount: "RM 31", status: "Active" },
  { id: "DB-1039", date: "9 Jun 2024", items: "2 Baju Melayu", amount: "RM 24", status: "Completed" },
  { id: "DB-1035", date: "7 Jun 2024", items: "1 Curtain (2 panels)", amount: "RM 30", status: "Completed" },
  { id: "DB-1031", date: "5 Jun 2024", items: "1 Suit", amount: "RM 20", status: "Completed" },
  { id: "DB-1028", date: "2 Jun 2024", items: "4 Shirts", amount: "RM 28", status: "Completed" },
];

const addresses = [
  { id: 1, label: "Home", address: "No. 12, Jalan Damai 3, Taman Mulia, 50480 Kuala Lumpur", isDefault: true },
  { id: 2, label: "Office", address: "Level 22, Menara Platinum, Jalan Putra, 50350 Kuala Lumpur", isDefault: false },
];

const loyaltyRewards = [
  { pts: 50, reward: "RM3 Discount", redeemed: true },
  { pts: 100, reward: "Free Wash (1 garment)", redeemed: true },
  { pts: 200, reward: "20% Discount on one order", redeemed: false },
  { pts: 500, reward: "Free Wash (premium package)", redeemed: false },
];

export function UserProfile() {
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("Ahmad Faizal");
  const [email, setEmail] = useState("ahmad.faizal@email.com");
  const [phone, setPhone] = useState("012-345 6789");
  const [activeTab, setActiveTab] = useState("info");
  const [redeemedIds, setRedeemedIds] = useState<number[]>([50, 100]); // already redeemed
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setEditMode(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const tabs = [
    { id: "info", label: "Info", icon: User },
    { id: "address", label: "Address", icon: MapPin },
    { id: "orders", label: "Order History", icon: Package },
    { id: "loyalty", label: "Loyalty", icon: Star },
  ];

  return (
    <DashboardLayout title="My Profile">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Profile Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center gap-5"
          style={{ background: "linear-gradient(135deg, #0F5D3E, #1E8F5A)", boxShadow: "0 8px 32px rgba(15,93,62,0.25)" }}>
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white" style={{ background: "rgba(174,232,196,0.25)" }}>A</div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#AEE8C4" }}>
              <Edit3 size={13} color="#0F5D3E" />
            </button>
          </div>
          <div className="flex-1">
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "white", fontSize: "22px" }}>{name}</h2>
            <p style={{ color: "rgba(174,232,196,0.85)", fontSize: "14px" }}>{email}</p>
            <div className="flex flex-wrap gap-3 mt-3">
              {[
                { label: "42 Orders", icon: "📦" },
                { label: "120 Points", icon: "⭐" },
                { label: "Member Since 2022", icon: "🏅" },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: "rgba(255,255,255,0.12)" }}>
                  <span style={{ fontSize: "12px" }}>{stat.icon}</span>
                  <span style={{ color: "white", fontSize: "12px", fontWeight: 600 }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "white", fontSize: "28px" }}>RM 133</div>
            <div style={{ color: "rgba(174,232,196,0.8)", fontSize: "12px" }}>Total Spent</div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl flex-shrink-0 transition-all font-medium text-sm"
              style={{ background: activeTab === tab.id ? "#1E8F5A" : "white", color: activeTab === tab.id ? "white" : "#6B7B73", border: `1.5px solid ${activeTab === tab.id ? "#1E8F5A" : "rgba(30,143,90,0.15)"}` }}>
              <tab.icon size={15} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {/* Personal Info */}
          {activeTab === "info" && (
            <div className="p-6 rounded-3xl" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
              <div className="flex items-center justify-between mb-6">
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E" }}>Personal Information</h3>
                <button onClick={() => editMode ? handleSave() : setEditMode(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
                  style={{ background: editMode ? "#1E8F5A" : "#F0F7F3", color: editMode ? "white" : "#1E8F5A", fontWeight: 600, fontSize: "13px" }}>
                  {editMode ? <><Check size={14} /> Save</> : <><Edit3 size={14} /> Edit</>}
                </button>
              </div>
              {savedSuccess && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 p-3 rounded-xl mb-4" style={{ background: "#E8F8F0", border: "1px solid rgba(30,143,90,0.2)" }}>
                  <Check size={14} color="#1E8F5A" />
                  <span style={{ color: "#1E8F5A", fontSize: "13px", fontWeight: 600 }}>Profile updated successfully!</span>
                </motion.div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", value: name, setter: setName },
                  { label: "Email Address", value: email, setter: setEmail },
                  { label: "Phone Number", value: phone, setter: setPhone },
                  { label: "Date of Birth", value: "15 Mar 1990", setter: () => {} },
                ].map(field => (
                  <div key={field.label}>
                    <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "13px", marginBottom: "6px" }}>{field.label}</label>
                    <input value={field.value} onChange={e => editMode && field.setter(e.target.value)} readOnly={!editMode}
                      className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                      style={{ background: editMode ? "#F0F7F3" : "#FAFAFA", border: `1.5px solid ${editMode ? "rgba(30,143,90,0.25)" : "rgba(30,143,90,0.1)"}`, fontSize: "14px", color: "#1B1B1B" }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addresses */}
          {activeTab === "address" && (
            <div className="space-y-3">
              {addresses.map(addr => (
                <div key={addr.id} className="p-5 rounded-2xl flex items-start justify-between gap-4"
                  style={{ background: "white", border: `1.5px solid ${addr.isDefault ? "#1E8F5A" : "rgba(30,143,90,0.12)"}`, boxShadow: "0 2px 12px rgba(15,93,62,0.06)" }}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#F0F7F3" }}>
                      <MapPin size={18} color="#1E8F5A" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span style={{ fontWeight: 700, color: "#0F5D3E" }}>{addr.label}</span>
                        {addr.isDefault && <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "#E8F8F0", color: "#1E8F5A" }}>Default</span>}
                      </div>
                      <p style={{ color: "#6B7B73", fontSize: "13px", lineHeight: 1.5 }}>{addr.address}</p>
                    </div>
                  </div>
                  <button style={{ color: "#1E8F5A", fontSize: "13px", fontWeight: 600, flexShrink: 0 }}>Edit</button>
                </div>
              ))}
              <button className="w-full py-3 rounded-2xl border-2 border-dashed font-semibold transition-all hover:bg-green-50"
                style={{ borderColor: "#1E8F5A", color: "#1E8F5A", fontSize: "14px" }}>
                + Add New Address
              </button>
            </div>
          )}

          {/* Order History */}
          {activeTab === "orders" && (
            <div className="rounded-3xl overflow-hidden" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
              {orderHistory.map((order, i) => (
                <Link key={order.id} to="/tracking">
                  <div className="px-5 py-4 flex items-center justify-between gap-3 hover:bg-green-50/50 transition-colors cursor-pointer"
                    style={{ borderBottom: i < orderHistory.length - 1 ? "1px solid rgba(30,143,90,0.08)" : "none" }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#F0F7F3" }}>
                        <Package size={16} color="#1E8F5A" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px" }}>{order.id}</div>
                        <div style={{ color: "#6B7B73", fontSize: "12px" }}>{order.items}</div>
                        <div style={{ color: "#6B7B73", fontSize: "11px" }}>{order.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: order.status === "Active" ? "#E8F8F0" : "#F0F7F3", color: order.status === "Active" ? "#1E8F5A" : "#6B7B73" }}>{order.status}</span>
                      <span style={{ color: "#0F5D3E", fontWeight: 700, fontSize: "14px" }}>{order.amount}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Loyalty */}
          {activeTab === "loyalty" && (
            <div className="space-y-4">
              <div className="p-6 rounded-3xl" style={{ background: "linear-gradient(135deg, #FFF8EE, #FFE8B8)", border: "1px solid rgba(184,134,11,0.2)" }}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div style={{ fontSize: "32px", marginBottom: "4px" }}>⭐</div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#7A5200", fontSize: "20px" }}>120 Loyalty Points</h3>
                    <p style={{ color: "#A07000", fontSize: "13px" }}>Tier: Gold Member</p>
                  </div>
                  <div className="text-right">
                    <div style={{ color: "#7A5200", fontSize: "13px", fontWeight: 600 }}>80 more points needed</div>
                    <div style={{ color: "#A07000", fontSize: "12px" }}>to reach Platinum tier</div>
                    <div className="w-32 h-2 rounded-full mt-2" style={{ background: "rgba(184,134,11,0.2)" }}>
                      <div className="h-full rounded-full" style={{ width: "60%", background: "linear-gradient(90deg, #B8860B, #F0B429)" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-5 rounded-3xl" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "14px" }}>Available Rewards</h3>
                <div className="space-y-3">
                  {loyaltyRewards.map(r => {
                    const isRedeemed = redeemedIds.includes(r.pts);
                    const canRedeem = 120 >= r.pts && !isRedeemed;
                    return (
                      <div key={r.pts} className="flex items-center justify-between p-4 rounded-2xl transition-all"
                        style={{ background: isRedeemed ? "#F0F7F3" : "#FAFAFA", border: `1.5px solid ${isRedeemed ? "#1E8F5A" : "rgba(30,143,90,0.12)"}`, opacity: isRedeemed ? 0.7 : 1 }}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: isRedeemed ? "#E8F8F0" : "#F0F7F3" }}>
                            <span style={{ fontWeight: 800, color: isRedeemed ? "#1E8F5A" : "#6B7B73", fontSize: "13px" }}>{r.pts}pt</span>
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px" }}>{r.reward}</div>
                            <div style={{ color: "#6B7B73", fontSize: "12px" }}>{r.pts} points required</div>
                          </div>
                        </div>
                        {isRedeemed ? (
                          <span style={{ color: "#1E8F5A", fontSize: "12px", fontWeight: 600 }}>✓ Redeemed</span>
                        ) : (
                          <motion.button whileHover={canRedeem ? { scale: 1.05 } : {}} whileTap={canRedeem ? { scale: 0.95 } : {}}
                            disabled={!canRedeem} onClick={() => canRedeem && setRedeemedIds(ids => [...ids, r.pts])}
                            className="px-4 py-1.5 rounded-xl text-sm font-semibold transition-all"
                            style={{ background: canRedeem ? "#1E8F5A" : "#E0E0E0", color: canRedeem ? "white" : "#999", cursor: canRedeem ? "pointer" : "not-allowed" }}>
                            Redeem
                          </motion.button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
