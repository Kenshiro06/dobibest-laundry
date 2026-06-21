import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard, Package, Users,
  Truck, BarChart2, LogOut, Bell, Menu, ChevronDown
} from "lucide-react";
import { Logo } from "./Logo";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/staff" },
  { icon: Package, label: "Order Management", path: "/staff/orders" },
  { icon: Users, label: "Customers", path: "/staff/customers" },
  { icon: Truck, label: "Delivery", path: "/staff/delivery" },
  { icon: BarChart2, label: "Reports & Analytics", path: "/staff/reports" },
];

interface StaffLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function StaffLayout({ children, title = "Staff Dashboard" }: StaffLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (avatarRef.current && !avatarRef.current.contains(event.target as Node)) {
        setAvatarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const SidebarContent = () => (
    <div className="h-full flex flex-col" style={{ background: "#1B1B1B" }}>
      <div className="p-6 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <Logo size={40} variant="white" />
      </div>

      <div className="mx-4 mt-4 p-3 rounded-xl flex items-center gap-3" style={{ background: "rgba(30,143,90,0.15)", border: "1px solid rgba(30,143,90,0.25)" }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)", color: "white" }}>S</div>
        <div>
          <div style={{ color: "white", fontWeight: 600, fontSize: "12px" }}>Siti Aisyah</div>
          <div style={{ color: "#1E8F5A", fontSize: "10px" }}>Operations Manager</div>
        </div>
      </div>

      <nav className="flex-1 p-4 mt-2 overflow-y-auto">
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "8px", marginLeft: "8px" }}>NAVIGATION</div>
        {navItems.map(item => {
          const active = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}>
              <motion.div whileHover={{ x: 3 }}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl mb-1 transition-all"
                style={{ background: active ? "rgba(30,143,90,0.2)" : "transparent", border: active ? "1px solid rgba(30,143,90,0.3)" : "1px solid transparent" }}>
                <item.icon size={16} color={active ? "#1E8F5A" : "rgba(255,255,255,0.4)"} />
                <span style={{ color: active ? "#1E8F5A" : "rgba(255,255,255,0.5)", fontWeight: active ? 600 : 400, fontSize: "13px" }}>{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl cursor-pointer hover:bg-red-900/20 transition-colors"
          onClick={() => navigate("/")}
        >
          <LogOut size={16} color="rgba(255,255,255,0.3)" />
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "13px" }}>Logout</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#F4F4F6" }}>
      <div className="hidden lg:flex w-60 flex-shrink-0 flex-col">
        <SidebarContent />
      </div>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden" style={{ background: "rgba(0,0,0,0.6)" }}
              onClick={() => setSidebarOpen(false)} />
            <motion.div initial={{ x: -250 }} animate={{ x: 0 }} exit={{ x: -250 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-60 lg:hidden">
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-3 flex-shrink-0 sticky top-0 z-[100]" style={{ background: "rgba(255,255,255,0.98)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg" style={{ background: "#F4F4F6" }}>
              <Menu size={18} color="#1B1B1B" />
            </button>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#1B1B1B", fontSize: "18px" }}>{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button className="p-2 rounded-lg" style={{ background: "#F4F4F6" }}>
                <Bell size={16} color="#1B1B1B" />
                <div className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: "#d4183d" }} />
              </button>
            </div>
            <div ref={avatarRef} className="relative">
              <button
                className="flex items-center gap-2 cursor-pointer focus:outline-none"
                onClick={() => setAvatarOpen(!avatarOpen)}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>S</div>
                <ChevronDown size={14} color="#6B7B73" />
              </button>
              <AnimatePresence>
                {avatarOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-44 rounded-2xl overflow-hidden z-[9999]"
                    style={{ background: "white", boxShadow: "0 8px 30px rgba(0,0,0,0.15)", border: "1px solid rgba(0,0,0,0.08)" }}
                  >
                    <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                      <div style={{ fontWeight: 700, color: "#1B1B1B", fontSize: "13px" }}>Siti Aisyah</div>
                      <div style={{ color: "#6B7B73", fontSize: "11px" }}>Operations Manager</div>
                    </div>
                    <div
                      className="flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors cursor-pointer"
                      onClick={() => { setAvatarOpen(false); navigate("/"); }}
                    >
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#FFF0F3" }}>
                        <LogOut size={14} color="#d4183d" />
                      </div>
                      <span style={{ color: "#d4183d", fontSize: "13px", fontWeight: 600 }}>Logout</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}
