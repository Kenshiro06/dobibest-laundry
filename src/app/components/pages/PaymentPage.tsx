import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { DashboardLayout } from "../DashboardLayout";
import { CreditCard, Building2, Smartphone, CheckCircle2, ArrowRight } from "lucide-react";

const paymentMethods = [
  { id: "fpx", icon: <Building2 size={22} />, label: "FPX Online Banking", desc: "Maybank, CIMB, RHB and others" },
  { id: "debit", icon: <CreditCard size={22} />, label: "Debit Card", desc: "Visa or Mastercard" },
  { id: "credit", icon: <CreditCard size={22} />, label: "Credit Card", desc: "Visa, Mastercard, AmEx" },
  { id: "ewallet", icon: <Smartphone size={22} />, label: "e-Wallet", desc: "Touch 'n Go, GrabPay, Boost" },
];

const invoiceItems = [
  { label: "3 Shirts × Wash + Iron", amount: 21 },
  { label: "1 Trouser × Wash + Iron", amount: 9 },
  { label: "Delivery", amount: 5 },
];

const banks = ["Maybank", "CIMB Bank", "RHB Bank", "Public Bank", "Hong Leong", "AmBank", "Bank Islam"];

export function PaymentPage() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("fpx");
  const [selectedBank, setSelectedBank] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const total = invoiceItems.reduce((a, b) => a + b.amount, 0);

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 2000);
  };

  if (success) {
    return (
      <DashboardLayout title="Payment">
        <div className="max-w-md mx-auto flex flex-col items-center justify-center py-16">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <div className="w-28 h-28 rounded-full flex items-center justify-center mb-6" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
              <CheckCircle2 size={56} color="white" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "28px", marginBottom: "8px" }}>Payment Successful! 🎉</h2>
            <p style={{ color: "#6B7B73", fontSize: "16px", marginBottom: "24px" }}>Your order has been confirmed. Thank you!</p>
            <div className="p-6 rounded-3xl mb-6" style={{ background: "white", border: "1px solid rgba(30,143,90,0.12)", boxShadow: "0 8px 30px rgba(15,93,62,0.1)" }}>
              <div className="flex justify-between mb-3">
                <span style={{ color: "#6B7B73", fontSize: "14px" }}>Order No.</span>
                <span style={{ color: "#0F5D3E", fontWeight: 700, fontSize: "14px" }}>DB-1043</span>
              </div>
              <div className="flex justify-between mb-3">
                <span style={{ color: "#6B7B73", fontSize: "14px" }}>Amount Paid</span>
                <span style={{ color: "#1E8F5A", fontWeight: 800, fontSize: "18px" }}>RM {total}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "#6B7B73", fontSize: "14px" }}>Date</span>
                <span style={{ color: "#0F5D3E", fontWeight: 600, fontSize: "14px" }}>10 Jun 2024</span>
              </div>
            </div>
            <div className="p-3 rounded-xl mb-6" style={{ background: "#E8F8F0" }}>
              <p style={{ color: "#1E8F5A", fontSize: "13px", fontWeight: 600 }}>✨ +35 Loyalty Points added to your account!</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => navigate("/dashboard")} className="px-8 py-3 rounded-2xl text-white font-semibold" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
                Back to Dashboard
              </button>
              <button onClick={() => navigate("/tracking")} className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold" style={{ background: "#F0F7F3", color: "#1E8F5A", border: "1.5px solid rgba(30,143,90,0.2)" }}>
                <ArrowRight size={16} /> View Order Status
              </button>
            </div>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Payment">
      <div className="max-w-3xl mx-auto grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <div className="p-6 rounded-3xl" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "16px" }}>Payment Method</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {paymentMethods.map(pm => (
                <motion.div key={pm.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  onClick={() => setMethod(pm.id)}
                  className="p-4 rounded-2xl cursor-pointer transition-all"
                  style={{ background: method === pm.id ? "#F0F7F3" : "#FAFAFA", border: `2px solid ${method === pm.id ? "#1E8F5A" : "rgba(30,143,90,0.12)"}` }}>
                  <div className="flex items-center gap-3">
                    <div style={{ color: method === pm.id ? "#1E8F5A" : "#6B7B73" }}>{pm.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "13px" }}>{pm.label}</div>
                      <div style={{ color: "#6B7B73", fontSize: "11px" }}>{pm.desc}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {method === "fpx" && (
                <motion.div key="fpx" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "10px" }}>Select Bank</div>
                  <div className="grid grid-cols-2 gap-2">
                    {banks.map(bank => (
                      <button key={bank} onClick={() => setSelectedBank(bank)}
                        className="py-2.5 px-3 rounded-xl text-left transition-all"
                        style={{ background: selectedBank === bank ? "#F0F7F3" : "#FAFAFA", border: `1.5px solid ${selectedBank === bank ? "#1E8F5A" : "rgba(30,143,90,0.12)"}`, fontSize: "13px", fontWeight: selectedBank === bank ? 600 : 400, color: selectedBank === bank ? "#0F5D3E" : "#1B1B1B" }}>
                        {bank}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {(method === "debit" || method === "credit") && (
                <motion.div key="card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                  <div>
                    <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>Card Number</label>
                    <input value={cardNum} onChange={e => setCardNum(e.target.value.replace(/\D/g, "").slice(0, 16))} placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 rounded-xl outline-none"
                      style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>Name on Card</label>
                    <input value={cardName} onChange={e => setCardName(e.target.value)} placeholder="AHMAD FAIZAL"
                      className="w-full px-4 py-3 rounded-xl outline-none"
                      style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>Expiry Date</label>
                      <input value={expiry} onChange={e => setExpiry(e.target.value)} placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-xl outline-none"
                        style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>CVV</label>
                      <input value={cvv} onChange={e => setCvv(e.target.value.slice(0, 3))} placeholder="123" type="password"
                        className="w-full px-4 py-3 rounded-xl outline-none"
                        style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }} />
                    </div>
                  </div>
                </motion.div>
              )}

              {method === "ewallet" && (
                <motion.div key="ewallet" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="grid grid-cols-3 gap-3">
                    {["Touch 'n Go", "GrabPay", "Boost"].map(w => (
                      <button key={w} onClick={() => setSelectedBank(w)}
                        className="py-3 rounded-xl transition-all font-medium text-sm"
                        style={{ background: selectedBank === w ? "#F0F7F3" : "#FAFAFA", border: `1.5px solid ${selectedBank === w ? "#1E8F5A" : "rgba(30,143,90,0.12)"}`, color: selectedBank === w ? "#0F5D3E" : "#1B1B1B" }}>
                        {w}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Invoice */}
        <div className="lg:col-span-2">
          <div className="p-6 rounded-3xl sticky top-6" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "16px" }}>Invoice</h3>
            <div style={{ color: "#6B7B73", fontSize: "12px", marginBottom: "12px" }}>Order #DB-1043</div>
            <div className="space-y-3 mb-4">
              {invoiceItems.map(item => (
                <div key={item.label} className="flex justify-between" style={{ borderBottom: "1px solid rgba(30,143,90,0.08)", paddingBottom: "10px" }}>
                  <span style={{ color: "#1B1B1B", fontSize: "13px" }}>{item.label}</span>
                  <span style={{ color: "#1E8F5A", fontWeight: 600, fontSize: "13px" }}>RM {item.amount}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between py-4 px-4 rounded-2xl mb-6" style={{ background: "linear-gradient(135deg, #F0F7F3, #E8F8F0)" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E" }}>Total</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#1E8F5A", fontSize: "20px" }}>RM {total}</span>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={handlePay} disabled={loading}
              className="w-full py-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-2"
              style={{ background: loading ? "#6B7B73" : "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontSize: "15px", boxShadow: "0 6px 20px rgba(30,143,90,0.3)" }}>
              {loading ? <><span className="animate-spin">⏳</span> Processing...</> : <>💳 Pay RM {total}</>}
            </motion.button>
            <div className="mt-3 text-center" style={{ color: "#6B7B73", fontSize: "12px" }}>
              🔒 Secure & SSL encrypted
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
