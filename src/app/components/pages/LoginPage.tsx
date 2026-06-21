import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Mail, Lock, Eye, EyeOff, ChevronLeft, AlertCircle, User, Phone } from "lucide-react";
import { Logo } from "../Logo";

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = () => {
    setError("");
    
    // Validation for both login and signup
    if (!email.trim()) { setError("Please enter your email address."); return; }
    if (!email.includes("@")) { setError("Invalid email format."); return; }
    if (!password.trim()) { setError("Please enter your password."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    
    // Additional validation for signup
    if (isSignUp) {
      if (!name.trim()) { setError("Please enter your full name."); return; }
      if (!phone.trim()) { setError("Please enter your phone number."); return; }
      if (phone.length < 10) { setError("Invalid phone number."); return; }
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Route staff/admin to staff dashboard, others to user dashboard
      const isStaff = email.toLowerCase().includes("staff") || email.toLowerCase().includes("admin");
      navigate(isStaff ? "/staff" : "/dashboard");
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError("");
    setEmail("");
    setPassword("");
    setName("");
    setPhone("");
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "var(--font-body)" }}>
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden" style={{ background: "linear-gradient(145deg, #0F5D3E 0%, #1E8F5A 60%, #2BA66B 100%)" }}>
        {/* Animated background particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: `${30 + i * 15}px`, height: `${30 + i * 15}px`,
              left: `${(i * 17) % 90}%`, top: `${(i * 23) % 85}%`,
              background: "#AEE8C4"
            }}
            animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}

        <Link to="/" className="absolute top-12 left-12 z-10">
          <Logo size={40} variant="white" />
        </Link>

        <div className="flex items-center justify-center w-full px-12 relative z-10" style={{ marginTop: "-120px" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div style={{ fontSize: "80px", marginBottom: "24px" }}>✨</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "white", fontSize: "36px", lineHeight: 1.2, marginBottom: "16px" }}>
              Welcome to Your<br />Premium Experience
            </h2>
            <p style={{ color: "rgba(174,232,196,0.9)", fontSize: "17px", lineHeight: 1.7, maxWidth: "360px" }}>
              Access your personalized dashboard to manage laundry services, track orders in real-time, and experience the finest garment care.
            </p>
            <div className="flex flex-col gap-3 mt-8">
              {["🧺 Real-time order tracking", "⭐ Exclusive loyalty rewards", "🚚 Premium pickup & delivery"].map(f => (
                <div key={f} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
                  <span style={{ color: "white", fontSize: "14px" }}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-12 z-10" style={{ color: "rgba(174,232,196,0.5)", fontSize: "13px" }}>© 2024 DOBIBEST. Fast • Clean • Reliable</div>
      </div>

      {/* Right Panel — Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12" style={{ background: "#F9FBF9" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8" style={{ color: "#1E8F5A", fontWeight: 600, fontSize: "14px" }}>
            <ChevronLeft size={16} /> Back to Home
          </Link>

          {/* Glass card */}
          <div className="p-8 rounded-3xl" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(30,143,90,0.12)", boxShadow: "0 20px 60px rgba(15,93,62,0.15)" }}>
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <Logo size={64} variant="icon-only" />
              </div>
              <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#0F5D3E", fontSize: "28px", marginBottom: "6px" }}>
                {isSignUp ? "Sign Up" : "Login"}
              </h1>
              <p style={{ color: "#6B7B73", fontSize: "14px" }}>
                {isSignUp ? "Create a new account to get started" : "Enter your account details"}
              </p>
            </div>

            {/* Google Button */}
            {!isSignUp && (
              <>
                <motion.button
                  whileHover={{ scale: 1.01, boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl mb-6 font-semibold transition-all"
                  style={{ background: "white", border: "1.5px solid rgba(30,143,90,0.2)", color: "#1B1B1B", fontSize: "15px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </motion.button>

                <div className="flex items-center gap-3 mb-6">
                  <div className="flex-1 h-px" style={{ background: "rgba(30,143,90,0.15)" }} />
                  <span style={{ color: "#6B7B73", fontSize: "13px" }}>or login with email</span>
                  <div className="flex-1 h-px" style={{ background: "rgba(30,143,90,0.15)" }} />
                </div>
              </>
            )}

            {/* Error Message */}
            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 rounded-xl mb-4" style={{ background: "#FFF0F3", border: "1px solid rgba(212,24,61,0.2)" }}>
                <AlertCircle size={14} color="#d4183d" />
                <span style={{ color: "#d4183d", fontSize: "13px", fontWeight: 500 }}>{error}</span>
              </motion.div>
            )}

            {/* Name (Sign Up Only) */}
            {isSignUp && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-4">
                <label style={{ display: "block", color: "#1B1B1B", fontWeight: 600, fontSize: "14px", marginBottom: "8px" }}>Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2" color="#6B7B73" />
                  <input
                    type="text"
                    value={name}
                    onChange={e => { setName(e.target.value); setError(""); }}
                    onKeyDown={handleKeyDown}
                    placeholder="Ahmad Faizal"
                    className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                    style={{ background: "#F0F7F3", border: `1.5px solid ${error && !name ? "#d4183d" : "rgba(30,143,90,0.15)"}`, fontSize: "14px", color: "#1B1B1B" }}
                    onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                    onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")}
                  />
                </div>
              </motion.div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label style={{ display: "block", color: "#1B1B1B", fontWeight: 600, fontSize: "14px", marginBottom: "8px" }}>Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2" color="#6B7B73" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(""); }}
                  onKeyDown={handleKeyDown}
                  placeholder="name@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                  style={{ background: "#F0F7F3", border: `1.5px solid ${error && !email ? "#d4183d" : "rgba(30,143,90,0.15)"}`, fontSize: "14px", color: "#1B1B1B" }}
                  onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                  onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label style={{ color: "#1B1B1B", fontWeight: 600, fontSize: "14px" }}>Password</label>
                <a href="#" style={{ color: "#1E8F5A", fontSize: "13px", fontWeight: 500 }}>Forgot password?</a>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2" color="#6B7B73" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  onKeyDown={handleKeyDown}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-xl outline-none transition-all"
                  style={{ background: "#F0F7F3", border: `1.5px solid ${error && !password ? "#d4183d" : "rgba(30,143,90,0.15)"}`, fontSize: "14px", color: "#1B1B1B" }}
                  onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                  onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2">
                  {showPassword ? <EyeOff size={16} color="#6B7B73" /> : <Eye size={16} color="#6B7B73" />}
                </button>
              </div>
            </div>

            {/* Phone (Sign Up Only) */}
            {isSignUp && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-6">
                <label style={{ display: "block", color: "#1B1B1B", fontWeight: 600, fontSize: "14px", marginBottom: "8px" }}>Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2" color="#6B7B73" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => { setPhone(e.target.value); setError(""); }}
                    onKeyDown={handleKeyDown}
                    placeholder="012-345 6789"
                    className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                    style={{ background: "#F0F7F3", border: `1.5px solid ${error && !phone ? "#d4183d" : "rgba(30,143,90,0.15)"}`, fontSize: "14px", color: "#1B1B1B" }}
                    onFocus={e => (e.target.style.borderColor = "#1E8F5A")}
                    onBlur={e => (e.target.style.borderColor = "rgba(30,143,90,0.15)")}
                  />
                </div>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl text-white font-semibold flex items-center justify-center gap-2"
              style={{ background: loading ? "#6B7B73" : "linear-gradient(135deg, #1E8F5A, #0F5D3E)", fontSize: "15px", boxShadow: "0 6px 20px rgba(30,143,90,0.3)", transition: "all 0.3s" }}
            >
              {loading ? (
                <><span className="animate-spin">⏳</span> {isSignUp ? "Registering..." : "Logging in..."}</>
              ) : (
                isSignUp ? "Sign Up" : "Login"
              )}
            </motion.button>

            <p className="text-center mt-5" style={{ color: "#6B7B73", fontSize: "14px" }}>
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button onClick={toggleMode} style={{ color: "#1E8F5A", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
                {isSignUp ? "Login" : "Register now"}
              </button>
            </p>

            <div className="mt-4 p-3 rounded-xl text-center" style={{ background: "#F0F7F3" }}>
              <p style={{ color: "#6B7B73", fontSize: "12px" }}>
                🔒 Your information is safe and protected
              </p>
            </div>
          </div>

          {/* Quick Login Demo */}
          <div className="mt-6 p-4 rounded-2xl" style={{ background: "#F9F9F9", border: "1px solid rgba(0,0,0,0.06)" }}>
            <p style={{ color: "#1B1B1B", fontSize: "13px", fontWeight: 600, marginBottom: "10px", textAlign: "center" }}>🚀 Try Demo Login</p>
            <div className="grid grid-cols-2 gap-3">
              {/* Customer Demo */}
              <div className="text-center">
                <div style={{ fontSize: "28px", marginBottom: "6px" }}>👤</div>
                <p style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "6px" }}>Customer</p>
                <button
                  onClick={() => { setEmail("ahmad@email.com"); setPassword("customer123"); setError(""); }}
                  className="w-full px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #4B73C9, #3A5FA8)", color: "white", boxShadow: "0 2px 8px rgba(75,115,201,0.3)" }}>
                  Demo Customer
                </button>
              </div>
              
              {/* Staff Demo */}
              <div className="text-center">
                <div style={{ fontSize: "28px", marginBottom: "6px" }}>👨‍💼</div>
                <p style={{ color: "#6B7B73", fontSize: "11px", marginBottom: "6px" }}>Staff</p>
                <button
                  onClick={() => { setEmail("staff@dobibest.com"); setPassword("staff123"); setError(""); }}
                  className="w-full px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", color: "white", boxShadow: "0 2px 8px rgba(30,143,90,0.3)" }}>
                  Demo Staff
                </button>
              </div>
            </div>
            <p style={{ color: "#6B7B73", fontSize: "10px", marginTop: "8px", textAlign: "center" }}>
              💡 Click to auto-fill demo credentials
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
