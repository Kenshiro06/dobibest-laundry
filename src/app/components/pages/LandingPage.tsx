import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Sparkles, Star, ChevronRight, Phone, Mail, MapPin,
  ShieldCheck, Clock, Truck, Leaf, Menu, X, CheckCircle2
} from "lucide-react";
import { Logo } from "../Logo";

const services = [
  { icon: "👔", title: "Normal Wash, Drying & Folding", desc: "Professional washing, drying and folding service" },
  { icon: "🧥", title: "Dry Cleaning & Wet Cleaning", desc: "Dry and wet cleaning for all garment types" },
  { icon: "👜", title: "Bag, Baggage & Handbag Spa", desc: "Specialist spa service for bags and luggage" },
  { icon: "👗", title: "Special & Other Garments", desc: "Specialist cleaning for delicate garments" },
  { icon: "🤲", title: "Hand Wash / Premium Wash", desc: "Premium hand wash for sensitive fabrics" },
  { icon: "🔥", title: "Ironing", desc: "Professional ironing service" },
  { icon: "🧳", title: "Leather Care", desc: "Specialist care for leather goods" },
  { icon: "🕌", title: "Muslim Friendly", desc: "Syariah compliant wet cleaning method" },
];

const stats = [
  { value: "15K+", label: "Loyal Customers" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "24h", label: "Express Service" },
  { value: "15+", label: "Years Experience" },
];

const testimonials = [
  { name: "Nurul Ain", role: "Housewife", text: "Best service! My clothes are always clean and fresh. Very satisfied.", rating: 5 },
  { name: "Ahmad Faizal", role: "Entrepreneur", text: "Professional and punctual. My suit is always neat every time I collect from DOBIBEST.", rating: 5 },
  { name: "Sarah Lim", role: "University Student", text: "Affordable price, high quality. I recommend to all my friends.", rating: 5 },
];

const pricing = [
  { item: "Shirt / T-Shirt", wash: "RM 5", iron: "RM 3", both: "RM 7" },
  { item: "Trousers", wash: "RM 6", iron: "RM 4", both: "RM 9" },
  { item: "Baju Melayu / Kurung", wash: "RM 8", iron: "RM 5", both: "RM 12" },
  { item: "Suit", wash: "–", iron: "RM 10", both: "RM 20 (Dry Clean)" },
  { item: "Blanket", wash: "RM 18", iron: "–", both: "RM 18" },
  { item: "Curtain (per panel)", wash: "RM 15", iron: "RM 8", both: "RM 20" },
];

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9FBF9] overflow-x-hidden" style={{ fontFamily: "var(--font-body)" }}>

      {/* Sticky Glassmorphism Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(30,143,90,0.12)" : "none",
          boxShadow: scrolled ? "0 4px 24px rgba(15,93,62,0.08)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/">
            <Logo size={40} />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[["Home","#home"],["Services","#services"],["Pricing","#pricing"],["Contact","#contact"]].map(([label,href]) => (
              <a key={label} href={href} style={{ color: "#1B1B1B", fontWeight: 500, fontSize: "15px" }} className="hover:text-green-600 transition-colors">{label}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login">
              <button className="px-6 py-2.5 rounded-xl transition-all hover:scale-105" style={{ background: "white", color: "#1E8F5A", fontWeight: 700, fontSize: "15px", border: "2px solid #1E8F5A", boxShadow: "0 2px 8px rgba(30,143,90,0.15)" }}>
                Login
              </button>
            </Link>
            <Link to="/login">
              <button className="px-6 py-2.5 rounded-xl text-white transition-all hover:scale-105" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontWeight: 700, fontSize: "15px", boxShadow: "0 4px 12px rgba(30,143,90,0.3)" }}>
                Book Now
              </button>
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} color="#1E8F5A" /> : <Menu size={24} color="#1E8F5A" />}
          </button>
        </div>

        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden px-6 pb-4 flex flex-col gap-4" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)" }}>
            {[["Home","#home"],["Services","#services"],["Pricing","#pricing"],["Contact","#contact"]].map(([label,href]) => (
              <a key={label} href={href} style={{ color: "#1B1B1B", fontWeight: 500 }} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <Link to="/login"><button className="w-full py-3 rounded-xl" style={{ background: "white", border: "2px solid #1E8F5A", color: "#1E8F5A", fontWeight: 700, boxShadow: "0 2px 8px rgba(30,143,90,0.15)" }}>Login</button></Link>
            <Link to="/login"><button className="w-full py-3 rounded-xl text-white" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontWeight: 700, boxShadow: "0 4px 12px rgba(30,143,90,0.3)" }}>Book Now</button></Link>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "linear-gradient(135deg, #0F5D3E 0%, #1E8F5A 50%, #2BA66B 100%)" }}>
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #AEE8C4, transparent)" }} />
          <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #AEE8C4, transparent)" }} />
          {/* Floating hanger elements */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white opacity-20"
              style={{ left: `${10 + i * 16}%`, top: `${20 + (i % 3) * 25}%`, fontSize: "32px" }}
              animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
            >
              🧺
            </motion.div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(174,232,196,0.2)", border: "1px solid rgba(174,232,196,0.4)" }}>
              <Sparkles size={14} color="#AEE8C4" />
              <span style={{ color: "#AEE8C4", fontSize: "13px", fontWeight: 600 }}>Trusted Since 2009</span>
            </div>
            <h1 className="text-white mb-4" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(40px, 6vw, 68px)", lineHeight: 1.1 }}>
              DOBIBEST
              <span className="block" style={{ color: "#AEE8C4" }}>Premium Laundry &</span>
              <span className="block text-white">Dry Cleaning</span>
            </h1>
            <p className="mb-3" style={{ color: "rgba(174,232,196,0.9)", fontSize: "18px", fontWeight: 600, letterSpacing: "0.1em" }}>
              Fast • Clean • Reliable
            </p>
            <p className="mb-8" style={{ color: "rgba(255,255,255,0.8)", fontSize: "17px", lineHeight: 1.7, maxWidth: "480px" }}>
              Professional laundry services in Shah Alam since 2009. Premium quality, modern technology and delivery right to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl text-white shadow-lg"
                  style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", border: "2px solid rgba(255,255,255,0.4)", fontWeight: 700, fontSize: "16px" }}>
                  Book Laundry <ChevronRight size={18} />
                </motion.button>
              </Link>
              <a href="#services">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl"
                  style={{ background: "rgba(255,248,238,0.95)", color: "#0F5D3E", fontWeight: 700, fontSize: "16px" }}>
                  View Services
                </motion.button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <div style={{ color: "#AEE8C4", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "28px" }}>{s.value}</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="hidden lg:flex justify-center">
            <div className="relative">
              {/* Glassmorphism card */}
              <div className="rounded-3xl p-8 w-80" style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.3)", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-4">
                    <Logo size={80} variant="icon-only" />
                  </div>
                  <div style={{ color: "white", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "20px" }}>Active Services</div>
                </div>
                {[
                  { label: "Active Orders", value: "3 Orders", icon: "📦" },
                  { label: "Current Status", value: "Being Washed", icon: "✅" },
                  { label: "Ready By", value: "Today, 5PM", icon: "🕐" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-3 rounded-xl mb-2" style={{ background: "rgba(255,255,255,0.1)" }}>
                    <div className="flex items-center gap-2">
                      <span>{item.icon}</span>
                      <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>{item.label}</span>
                    </div>
                    <span style={{ color: "#AEE8C4", fontWeight: 600, fontSize: "13px" }}>{item.value}</span>
                  </div>
                ))}
                <div className="mt-4 p-3 rounded-xl flex items-center justify-between" style={{ background: "rgba(174,232,196,0.2)" }}>
                  <span style={{ color: "#AEE8C4", fontSize: "13px", fontWeight: 600 }}>✨ 120 Loyalty Points</span>
                  <ChevronRight size={14} color="#AEE8C4" />
                </div>
              </div>
              {/* Floating mini cards */}
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute -top-6 -right-6 p-3 rounded-2xl shadow-lg"
                style={{ background: "#FFF8EE", border: "1px solid rgba(30,143,90,0.15)" }}>
                <div style={{ color: "#0F5D3E", fontWeight: 700, fontSize: "13px" }}>⭐ 4.9 Rating</div>
              </motion.div>
              <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-6 p-3 rounded-2xl shadow-lg"
                style={{ background: "#FFF8EE", border: "1px solid rgba(30,143,90,0.15)" }}>
                <div style={{ color: "#0F5D3E", fontWeight: 700, fontSize: "13px" }}>🚚 Free Delivery</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L60 70C120 60 240 40 360 36.7C480 33.3 600 46.7 720 50C840 53.3 960 46.7 1080 43.3C1200 40 1320 40 1380 40L1440 40V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V80Z" fill="#F9FBF9"/>
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: "#F0F7F3", color: "#1E8F5A", fontSize: "13px", fontWeight: 600 }}>
            <Sparkles size={14} /> Our Services
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "clamp(28px,4vw,42px)" }}>What We Offer</h2>
          <p style={{ color: "#6B7B73", fontSize: "16px", marginTop: "8px" }}>Complete services for all your laundry needs</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-3xl cursor-pointer group"
              style={{ background: "white", border: "1px solid rgba(30,143,90,0.1)", boxShadow: "0 4px 20px rgba(15,93,62,0.06)", transition: "all 0.3s" }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition-transform" style={{ background: "#F0F7F3" }}>
                {s.icon}
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", fontSize: "18px", marginBottom: "8px" }}>{s.title}</h3>
              <p style={{ color: "#6B7B73", fontSize: "14px", lineHeight: 1.6 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Muslim Friendly Section */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, #0F5D3E, #1E8F5A)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)" }}>
              <span style={{ fontSize: "20px" }}>🕌</span>
              <span style={{ color: "white", fontSize: "13px", fontWeight: 600 }}>Muslim Friendly</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "white", fontSize: "clamp(28px,4vw,38px)", marginBottom: "12px" }}>
              Syariah Compliant Wet Cleaning Method
            </h2>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "17px", maxWidth: "700px", margin: "0 auto", lineHeight: 1.7 }}>
              Our wet cleaning system is different from traditional dry cleaning — uses water and high-grade biodegradable detergents that are safe for prayer.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="p-6 rounded-3xl" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🤲</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "white", fontSize: "20px", marginBottom: "12px" }}>
                Prayer-Safe Cleaning
              </h3>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "15px", lineHeight: 1.7 }}>
                Safe for prayer mats (sejadah), telekung, hijab, jubah and all prayer garments. Providing peace of mind for your worship.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="p-6 rounded-3xl" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🌿</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "white", fontSize: "20px", marginBottom: "12px" }}>
                Eco-Friendly Method
              </h3>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "15px", lineHeight: 1.7 }}>
                Using high-grade bio-degradable smart detergents that are eco-friendly and safe for health.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16" style={{ background: "#F9FBF9" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "clamp(28px,4vw,40px)" }}>Why Choose DOBIBEST?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <ShieldCheck size={28} />, title: "Quality First", desc: "Careful processes, consistent finish" },
              { icon: <Clock size={28} />, title: "Convenience", desc: "We collect and deliver right to your doorstep" },
              { icon: <Truck size={28} />, title: "Experience", desc: "More than a decade serving since 2009" },
              { icon: <Leaf size={28} />, title: "Eco-Friendly", desc: "Biodegradable detergents, water-saving" },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-3xl text-center"
                style={{ background: "white", border: "1px solid rgba(30,143,90,0.15)", boxShadow: "0 4px 20px rgba(15,93,62,0.08)" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "#F0F7F3", color: "#1E8F5A" }}>{item.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", marginBottom: "8px" }}>{item.title}</div>
                <div style={{ color: "#6B7B73", fontSize: "14px" }}>{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ background: "#F0F7F3", color: "#1E8F5A", fontSize: "13px", fontWeight: 600 }}>
            <Sparkles size={14} /> Service Pricing
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "clamp(28px,4vw,42px)" }}>Transparent & Affordable Pricing</h2>
        </motion.div>
        <div className="rounded-3xl overflow-hidden" style={{ background: "white", boxShadow: "0 8px 40px rgba(15,93,62,0.08)", border: "1px solid rgba(30,143,90,0.1)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "linear-gradient(135deg, #0F5D3E, #1E8F5A)" }}>
                <th className="text-left px-6 py-4 text-white" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Garment Type</th>
                <th className="px-6 py-4 text-white" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Wash</th>
                <th className="px-6 py-4 text-white" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Iron</th>
                <th className="px-6 py-4 text-white" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Wash + Iron</th>
              </tr>
            </thead>
            <tbody>
              {pricing.map((row, i) => (
                <tr key={row.item} style={{ background: i % 2 === 0 ? "#F9FBF9" : "white" }} className="hover:bg-green-50 transition-colors">
                  <td className="px-6 py-4" style={{ color: "#1B1B1B", fontWeight: 500 }}>{row.item}</td>
                  <td className="px-6 py-4 text-center" style={{ color: "#1E8F5A", fontWeight: 600 }}>{row.wash}</td>
                  <td className="px-6 py-4 text-center" style={{ color: "#1E8F5A", fontWeight: 600 }}>{row.iron}</td>
                  <td className="px-6 py-4 text-center" style={{ color: "#0F5D3E", fontWeight: 700 }}>{row.both}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6" style={{ background: "#F0F7F3" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "clamp(28px,4vw,42px)" }}>What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-3xl" style={{ background: "white", boxShadow: "0 4px 20px rgba(15,93,62,0.06)" }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="#1E8F5A" color="#1E8F5A" />)}
                </div>
                <p style={{ color: "#1B1B1B", lineHeight: 1.7, marginBottom: "16px", fontSize: "15px" }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontWeight: 700, fontSize: "16px" }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: "#1B1B1B", fontSize: "14px" }}>{t.name}</div>
                    <div style={{ color: "#6B7B73", fontSize: "12px" }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "clamp(28px,4vw,46px)", marginBottom: "16px" }}>
              Ready for Clean Clothes?
            </h2>
            <p style={{ color: "#6B7B73", fontSize: "17px", marginBottom: "32px" }}>
              Book now and enjoy your first laundry free!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/login">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className="px-10 py-4 rounded-2xl text-white shadow-lg flex items-center gap-2"
                  style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontWeight: 700, fontSize: "16px", boxShadow: "0 8px 24px rgba(30,143,90,0.3)" }}>
                  <CheckCircle2 size={18} /> Book Now
                </motion.button>
              </Link>
              <Link to="/login">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className="px-10 py-4 rounded-2xl font-semibold" style={{ background: "white", border: "2px solid #1E8F5A", color: "#1E8F5A", fontWeight: 700, fontSize: "16px", boxShadow: "0 4px 16px rgba(30,143,90,0.15)" }}>
                  Login
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" style={{ background: "#0F5D3E", color: "white" }} className="py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4"><Logo size={32} variant="white" /></div>
            <p style={{ color: "rgba(174,232,196,0.8)", fontSize: "14px", lineHeight: 1.7 }}>
              Dobibest began its operation since 2009. Professional laundry services in Shah Alam with priority to premium quality.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "12px" }}>Services</div>
            {["Normal Wash", "Dry Cleaning", "Ironing", "Pickup & Delivery"].map(s => (
              <div key={s} style={{ color: "rgba(174,232,196,0.7)", fontSize: "14px", marginBottom: "6px" }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "12px" }}>Links</div>
            {["About Us", "Blog", "Careers", "Privacy Policy"].map(s => (
              <div key={s} style={{ color: "rgba(174,232,196,0.7)", fontSize: "14px", marginBottom: "6px" }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "12px" }}>Contact</div>
            <a href="tel:+60193566635" className="flex items-center gap-2 mb-2 hover:text-white transition-colors" style={{ color: "rgba(174,232,196,0.8)", fontSize: "14px" }}>
              <Phone size={14} /><span>+601-9356 6635</span>
            </a>
            <a href="https://wa.me/60132877882" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mb-2 hover:text-white transition-colors" style={{ color: "rgba(174,232,196,0.8)", fontSize: "14px" }}>
              <Phone size={14} /><span>+601-3287 7882 (WhatsApp)</span>
            </a>
            <div className="flex items-center gap-2 mb-2" style={{ color: "rgba(174,232,196,0.8)", fontSize: "14px" }}><Mail size={14} /><span>info@dobibest.com.my</span></div>
            <div className="flex items-center gap-2" style={{ color: "rgba(174,232,196,0.8)", fontSize: "14px" }}><MapPin size={14} /><span>Seksyen 7, Shah Alam</span></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(174,232,196,0.2)" }}>
          <div style={{ color: "rgba(174,232,196,0.6)", fontSize: "13px" }}>© 2024 DOBIBEST. All rights reserved.</div>
          <div style={{ color: "rgba(174,232,196,0.6)", fontSize: "13px" }}>Fast • Clean • Reliable</div>
        </div>
      </footer>
    </div>
  );
}
