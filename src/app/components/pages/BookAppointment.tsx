import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { DashboardLayout } from "../DashboardLayout";
import { ChevronRight, ChevronLeft, Check, MapPin, Store, Minus, Plus } from "lucide-react";

const clothTypes = [
  { id: "shirt", icon: "👔", name: "Shirt / T-Shirt", price: { wash: 5, iron: 3, both: 7 } },
  { id: "melayu", icon: "🧕", name: "Baju Melayu / Kurung", price: { wash: 8, iron: 5, both: 12 } },
  { id: "suit", icon: "🧥", name: "Suit", price: { wash: 0, iron: 10, both: 20 } },
  { id: "blanket", icon: "🛏️", name: "Blanket", price: { wash: 18, iron: 0, both: 18 } },
  { id: "curtain", icon: "🪟", name: "Curtain", price: { wash: 15, iron: 8, both: 20 } },
  { id: "dress", icon: "👗", name: "Dress / Gown", price: { wash: 10, iron: 6, both: 15 } },
  { id: "uniform", icon: "🎒", name: "School Uniform", price: { wash: 5, iron: 3, both: 7 } },
  { id: "trouser", icon: "👖", name: "Trousers", price: { wash: 6, iron: 4, both: 9 } },
];

const services = [
  { id: "wash", icon: "💧", name: "Wash Only", desc: "Thoroughly washed with premium detergent" },
  { id: "iron", icon: "♨️", name: "Iron Only", desc: "Neatly ironed and pressed" },
  { id: "dryclean", icon: "✨", name: "Dry Cleaning", desc: "Dry cleaning for sensitive garments" },
  { id: "both", icon: "🌟", name: "Wash + Iron", desc: "Complete package, best value" },
];

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const steps = ["Select Items", "Choose Service", "Delivery", "Date & Time", "Summary"];

export function BookAppointment() {
  const [step, setStep] = useState(0);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedService, setSelectedService] = useState<string>("");
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const navigate = useNavigate();

  const updateQty = (id: string, delta: number) => {
    setQuantities(q => {
      const n = Math.max(0, (q[id] || 0) + delta);
      if (n === 0) {
        const { [id]: _, ...rest } = q;
        return rest;
      }
      return { ...q, [id]: n };
    });
  };

  const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0);

  const computeTotal = () => {
    let total = 0;
    Object.entries(quantities).forEach(([id, qty]) => {
      const cloth = clothTypes.find(c => c.id === id);
      if (!cloth || !qty) return;
      const svc = selectedService === "wash" ? cloth.price.wash
        : selectedService === "iron" ? cloth.price.iron
        : cloth.price.both;
      total += svc * qty;
    });
    if (deliveryType === "delivery") total += 5;
    return total;
  };

  const selectedItems = Object.entries(quantities).filter(([, q]) => q > 0);

  const today = new Date();
  const dateOptions = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i + 1);
    return d.toISOString().split("T")[0];
  });

  const StepIndicator = () => (
    <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-all"
              style={{
                background: i < step ? "#1E8F5A" : i === step ? "#0F5D3E" : "#F0F7F3",
                color: i <= step ? "white" : "#6B7B73",
                boxShadow: i === step ? "0 0 0 4px rgba(30,143,90,0.2)" : "none"
              }}
            >
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className="hidden sm:block" style={{ fontSize: "12px", fontWeight: i === step ? 700 : 400, color: i === step ? "#0F5D3E" : "#6B7B73" }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="w-6 h-0.5 flex-shrink-0" style={{ background: i < step ? "#1E8F5A" : "#E0EDE7" }} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <DashboardLayout title="Book Laundry">
      <div className="max-w-3xl mx-auto">
        <StepIndicator />

        <AnimatePresence mode="wait">
          {/* STEP 0: Select Cloth */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl mb-4" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "6px" }}>Select Garment Type</h2>
                <p style={{ color: "#6B7B73", fontSize: "14px", marginBottom: "20px" }}>Choose items and enter quantity</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {clothTypes.map(cloth => (
                    <div key={cloth.id} className="flex items-center justify-between p-4 rounded-2xl transition-all" style={{ background: quantities[cloth.id] ? "#F0F7F3" : "#FAFAFA", border: `1.5px solid ${quantities[cloth.id] ? "#1E8F5A" : "rgba(30,143,90,0.12)"}` }}>
                      <div className="flex items-center gap-3">
                        <span style={{ fontSize: "24px" }}>{cloth.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px" }}>{cloth.name}</div>
                          <div style={{ color: "#6B7B73", fontSize: "11px" }}>from RM {Math.min(...Object.values(cloth.price).filter(Boolean))}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQty(cloth.id, -1)} disabled={!quantities[cloth.id]}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                          style={{ background: quantities[cloth.id] ? "#1E8F5A" : "#F0F0F0" }}>
                          <Minus size={12} color={quantities[cloth.id] ? "white" : "#6B7B73"} />
                        </button>
                        <span style={{ width: "24px", textAlign: "center", fontWeight: 700, color: "#0F5D3E", fontSize: "15px" }}>{quantities[cloth.id] || 0}</span>
                        <button onClick={() => updateQty(cloth.id, 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center"
                          style={{ background: "#1E8F5A" }}>
                          <Plus size={12} color="white" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end">
                <button onClick={() => totalItems > 0 && setStep(1)} disabled={totalItems === 0}
                  className="flex items-center gap-2 px-8 py-3 rounded-2xl font-semibold transition-all"
                  style={{ background: totalItems > 0 ? "linear-gradient(135deg, #1E8F5A, #0F5D3E)" : "#E0E0E0", color: totalItems > 0 ? "white" : "#999", fontSize: "15px" }}>
                  Next ({totalItems} items) <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 1: Select Service */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl mb-4" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "6px" }}>Choose Service</h2>
                <p style={{ color: "#6B7B73", fontSize: "14px", marginBottom: "20px" }}>Select the type of laundry service</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map(svc => (
                    <motion.div key={svc.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedService(svc.id)}
                      className="p-5 rounded-2xl cursor-pointer transition-all"
                      style={{ background: selectedService === svc.id ? "#F0F7F3" : "#FAFAFA", border: `2px solid ${selectedService === svc.id ? "#1E8F5A" : "rgba(30,143,90,0.12)"}` }}>
                      <div className="flex items-start justify-between">
                        <span style={{ fontSize: "28px" }}>{svc.icon}</span>
                        {selectedService === svc.id && (
                          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#1E8F5A" }}>
                            <Check size={11} color="white" />
                          </div>
                        )}
                      </div>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginTop: "10px", marginBottom: "4px" }}>{svc.name}</div>
                      <div style={{ color: "#6B7B73", fontSize: "13px" }}>{svc.desc}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Price Table */}
                {selectedService && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-4 rounded-2xl" style={{ background: "#F0F7F3" }}>
                    <div style={{ fontWeight: 600, color: "#0F5D3E", marginBottom: "10px", fontSize: "14px" }}>Estimated Cost:</div>
                    {selectedItems.map(([id, qty]) => {
                      const cloth = clothTypes.find(c => c.id === id)!;
                      const price = selectedService === "wash" ? cloth.price.wash : selectedService === "iron" ? cloth.price.iron : cloth.price.both;
                      return (
                        <div key={id} className="flex justify-between py-1.5" style={{ borderBottom: "1px solid rgba(30,143,90,0.1)", fontSize: "13px" }}>
                          <span style={{ color: "#1B1B1B" }}>{cloth.icon} {cloth.name} × {qty}</span>
                          <span style={{ color: "#1E8F5A", fontWeight: 700 }}>RM {price * qty}</span>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(0)} className="flex items-center gap-2 px-6 py-3 rounded-2xl" style={{ background: "#F0F7F3", color: "#1E8F5A", fontWeight: 600 }}>
                  <ChevronLeft size={16} /> Back
                </button>
                <button onClick={() => selectedService && setStep(2)} disabled={!selectedService}
                  className="flex items-center gap-2 px-8 py-3 rounded-2xl font-semibold"
                  style={{ background: selectedService ? "linear-gradient(135deg, #1E8F5A, #0F5D3E)" : "#E0E0E0", color: selectedService ? "white" : "#999", fontSize: "15px" }}>
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Pickup or Delivery */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl mb-4" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "6px" }}>Delivery</h2>
                <p style={{ color: "#6B7B73", fontSize: "14px", marginBottom: "20px" }}>Choose how to send your laundry</p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { id: "pickup", icon: <Store size={32} color={deliveryType === "pickup" ? "#1E8F5A" : "#6B7B73"} />, title: "Self Pickup", desc: "Visit our branch directly", badge: "Free" },
                    { id: "delivery", icon: <MapPin size={32} color={deliveryType === "delivery" ? "#1E8F5A" : "#6B7B73"} />, title: "Home Delivery", desc: "We collect & deliver to your home", badge: "RM 5" },
                  ].map(opt => (
                    <motion.div key={opt.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      onClick={() => setDeliveryType(opt.id as "pickup" | "delivery")}
                      className="p-6 rounded-2xl cursor-pointer relative transition-all"
                      style={{ background: deliveryType === opt.id ? "#F0F7F3" : "#FAFAFA", border: `2px solid ${deliveryType === opt.id ? "#1E8F5A" : "rgba(30,143,90,0.12)"}` }}>
                      <div className="mb-3">{opt.icon}</div>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "4px" }}>{opt.title}</div>
                      <div style={{ color: "#6B7B73", fontSize: "13px" }}>{opt.desc}</div>
                      <div className="mt-2 inline-block px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: deliveryType === opt.id ? "#1E8F5A" : "#E0E0E0", color: deliveryType === opt.id ? "white" : "#666" }}>{opt.badge}</div>
                    </motion.div>
                  ))}
                </div>

                {deliveryType === "delivery" && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    <div>
                      <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>Delivery Address</label>
                      <input value={address} onChange={e => setAddress(e.target.value)} placeholder="House no., street, area, city..."
                        className="w-full px-4 py-3 rounded-xl outline-none"
                        style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }}
                        onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                        onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>Phone Number</label>
                      <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="01X-XXX XXXX"
                        className="w-full px-4 py-3 rounded-xl outline-none"
                        style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }}
                        onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                        onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "6px" }}>Notes (optional)</label>
                      <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Special instructions, landmark, etc..."
                        rows={3} className="w-full px-4 py-3 rounded-xl outline-none resize-none"
                        style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.15)", fontSize: "14px" }}
                        onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                        onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")} />
                    </div>
                  </motion.div>
                )}
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(1)} className="flex items-center gap-2 px-6 py-3 rounded-2xl" style={{ background: "#F0F7F3", color: "#1E8F5A", fontWeight: 600 }}>
                  <ChevronLeft size={16} /> Back
                </button>
                <button onClick={() => setStep(3)} className="flex items-center gap-2 px-8 py-3 rounded-2xl font-semibold text-white" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontSize: "15px" }}>
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Date & Time */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl mb-4" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "6px" }}>Date & Time</h2>
                <p style={{ color: "#6B7B73", fontSize: "14px", marginBottom: "20px" }}>Select a suitable date and time slot</p>
                <div className="mb-6">
                  <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "10px" }}>Select Date</div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {dateOptions.slice(0, 14).map(date => {
                      const d = new Date(date);
                      const dayName = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()];
                      const dayNum = d.getDate();
                      return (
                        <motion.button key={date} whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedDate(date)}
                          className="flex flex-col items-center py-2 rounded-xl transition-all"
                          style={{ background: selectedDate === date ? "#1E8F5A" : "#F0F7F3", color: selectedDate === date ? "white" : "#1B1B1B", border: `1.5px solid ${selectedDate === date ? "#1E8F5A" : "transparent"}` }}>
                          <span style={{ fontSize: "11px", opacity: 0.7 }}>{dayName}</span>
                          <span style={{ fontWeight: 700, fontSize: "16px" }}>{dayNum}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
                {selectedDate && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px", marginBottom: "10px" }}>Select Time Slot</div>
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map(time => (
                        <button key={time} onClick={() => setSelectedTime(time)}
                          className="py-2.5 rounded-xl transition-all font-medium text-sm"
                          style={{ background: selectedTime === time ? "#1E8F5A" : "#F0F7F3", color: selectedTime === time ? "white" : "#1B1B1B", border: `1.5px solid ${selectedTime === time ? "#1E8F5A" : "transparent"}` }}>
                          {time}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(2)} className="flex items-center gap-2 px-6 py-3 rounded-2xl" style={{ background: "#F0F7F3", color: "#1E8F5A", fontWeight: 600 }}>
                  <ChevronLeft size={16} /> Back
                </button>
                <button onClick={() => selectedDate && selectedTime && setStep(4)} disabled={!selectedDate || !selectedTime}
                  className="flex items-center gap-2 px-8 py-3 rounded-2xl font-semibold"
                  style={{ background: selectedDate && selectedTime ? "linear-gradient(135deg, #1E8F5A, #0F5D3E)" : "#E0E0E0", color: selectedDate && selectedTime ? "white" : "#999", fontSize: "15px" }}>
                  Review Order <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Summary */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl mb-4" style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "16px" }}>Order Summary</h2>
                {selectedItems.map(([id, qty]) => {
                  const cloth = clothTypes.find(c => c.id === id)!;
                  const price = selectedService === "wash" ? cloth.price.wash : selectedService === "iron" ? cloth.price.iron : cloth.price.both;
                  return (
                    <div key={id} className="flex justify-between py-3" style={{ borderBottom: "1px solid rgba(30,143,90,0.08)" }}>
                      <span style={{ color: "#1B1B1B" }}>{cloth.icon} {cloth.name} × {qty}</span>
                      <span style={{ color: "#1E8F5A", fontWeight: 600 }}>RM {price * qty}</span>
                    </div>
                  );
                })}
                {deliveryType === "delivery" && (
                  <div className="flex justify-between py-3" style={{ borderBottom: "1px solid rgba(30,143,90,0.08)" }}>
                    <span style={{ color: "#1B1B1B" }}>🚚 Delivery</span>
                    <span style={{ color: "#1E8F5A", fontWeight: 600 }}>RM 5</span>
                  </div>
                )}
                <div className="flex justify-between py-4 mt-2 rounded-2xl px-4" style={{ background: "linear-gradient(135deg, #F0F7F3, #E8F8F0)" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", fontSize: "16px" }}>Total</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#1E8F5A", fontSize: "20px" }}>RM {computeTotal()}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3 rounded-xl" style={{ background: "#F0F7F3" }}>
                    <div style={{ color: "#6B7B73", fontSize: "11px" }}>Service</div>
                    <div style={{ color: "#0F5D3E", fontWeight: 600 }}>{services.find(s => s.id === selectedService)?.name}</div>
                  </div>
                  <div className="p-3 rounded-xl" style={{ background: "#F0F7F3" }}>
                    <div style={{ color: "#6B7B73", fontSize: "11px" }}>Delivery</div>
                    <div style={{ color: "#0F5D3E", fontWeight: 600 }}>{deliveryType === "pickup" ? "Self Pickup" : "Home Delivery"}</div>
                  </div>
                  <div className="p-3 rounded-xl" style={{ background: "#F0F7F3" }}>
                    <div style={{ color: "#6B7B73", fontSize: "11px" }}>Date</div>
                    <div style={{ color: "#0F5D3E", fontWeight: 600 }}>{selectedDate}</div>
                  </div>
                  <div className="p-3 rounded-xl" style={{ background: "#F0F7F3" }}>
                    <div style={{ color: "#6B7B73", fontSize: "11px" }}>Time</div>
                    <div style={{ color: "#0F5D3E", fontWeight: 600 }}>{selectedTime}</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(3)} className="flex items-center gap-2 px-6 py-3 rounded-2xl" style={{ background: "#F0F7F3", color: "#1E8F5A", fontWeight: 600 }}>
                  <ChevronLeft size={16} /> Back
                </button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/payment")}
                  className="flex items-center gap-2 px-10 py-3.5 rounded-2xl font-semibold text-white shadow-lg"
                  style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontSize: "15px", boxShadow: "0 8px 24px rgba(30,143,90,0.3)" }}>
                  <Check size={18} /> Confirm & Proceed to Payment
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
