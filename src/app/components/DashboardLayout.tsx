import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard, CalendarPlus, Package, CreditCard,
  User, LogOut, Bell, Search, Menu, X, ChevronDown
} from "lucide-react";
import { Logo } from "./Logo";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: CalendarPlus, label: "Book Service", path: "/book" },
  { icon: Package, label: "My Orders", path: "/tracking" },
  { icon: CreditCard, label: "Payment", path: "/payment" },
  { icon: User, label: "Profile", path: "/profile" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function DashboardLayout({ children, title = "Dashboard" }: DashboardLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
      if (avatarRef.current && !avatarRef.current.contains(event.target as Node)) {
        setAvatarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

    const notifications = [
    { text: "Order #DB-1042 ready for pickup", time: "5 min ago", unread: true },
    { text: "Order #DB-1039 is being washed", time: "2 hours ago", unread: true },
    { text: "Payment RM28 successful", time: "1 day ago", unread: false },
  ];

  const SidebarContent = () => (
    <div className="h-full flex flex-col" style={{ background: "linear-gradient(180deg, #0F5D3E 0%, #0A4A31 100%)" }}>
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: "rgba(174,232,196,0.15)" }}>
        <Link to="/">
          <Logo size={40} variant="white" />
        </Link>
      </div>

      {/* User Badge */}
      <div className="mx-4 mt-4 p-3 rounded-2xl flex items-center gap-3" style={{ background: "rgba(174,232,196,0.1)", border: "1px solid rgba(174,232,196,0.15)" }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold" style={{ background: "linear-gradient(135deg, #1E8F5A, #AEE8C4)" }}>
          A
        </div>
        <div>
          <div style={{ color: "white", fontWeight: 600, fontSize: "13px" }}>Ahmad Faizal</div>
          <div style={{ color: "rgba(174,232,196,0.7)", fontSize: "11px" }}>120 Loyalty Points ⭐</div>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div style={{ color: "rgba(174,232,196,0.5)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "8px", marginLeft: "8px" }}>MAIN MENU</div>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}>
              <motion.div
                whileHover={{ x: 3 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all"
                style={{
                  background: active ? "rgba(174,232,196,0.2)" : "transparent",
                  border: active ? "1px solid rgba(174,232,196,0.25)" : "1px solid transparent",
                }}
              >
                <item.icon size={18} color={active ? "#AEE8C4" : "rgba(174,232,196,0.6)"} />
                <span style={{ color: active ? "#AEE8C4" : "rgba(174,232,196,0.7)", fontWeight: active ? 600 : 400, fontSize: "14px" }}>{item.label}</span>
                {active && <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: "#AEE8C4" }} />}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t" style={{ borderColor: "rgba(174,232,196,0.15)" }}>
        <Link to="/">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer hover:bg-red-900/20 transition-colors">
            <LogOut size={18} color="rgba(174,232,196,0.5)" />
            <span style={{ color: "rgba(174,232,196,0.5)", fontSize: "14px" }}>Logout</span>
          </div>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#F0F7F3" }}>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 flex-shrink-0 flex-col" style={{ borderRight: "1px solid rgba(174,232,196,0.2)" }}>
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: "rgba(0,0,0,0.5)" }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-64 lg:hidden"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 flex-shrink-0 sticky top-0 z-[100]" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(30,143,90,0.1)" }}>
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl" style={{ background: "#F0F7F3" }}>
              <Menu size={20} color="#1E8F5A" />
            </button>
            <div>
              <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0F5D3E", fontSize: "20px", lineHeight: 1.2 }}>{title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "#F0F7F3", border: "1.5px solid rgba(30,143,90,0.1)" }}>
              <Search size={15} color="#6B7B73" />
            </div>

            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button onClick={() => { setNotifOpen(!notifOpen); setAvatarOpen(false); }} className="relative p-2 rounded-xl transition-colors" style={{ background: "#F0F7F3" }}>
                <Bell size={18} color="#1E8F5A" />
                <div className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: "#d4183d" }} />
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-80 rounded-2xl overflow-hidden z-[9999]"
                    style={{ background: "white", boxShadow: "0 12px 40px rgba(15,93,62,0.15)", border: "1px solid rgba(30,143,90,0.12)" }}
                  >
                    <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(30,143,90,0.1)" }}>
                      <span style={{ fontWeight: 700, color: "#0F5D3E", fontSize: "14px" }}>Notifications</span>
                    </div>
                    {notifications.map((n, i) => (
                      <div key={i} className="px-4 py-3 hover:bg-green-50 transition-colors" style={{ borderBottom: "1px solid rgba(30,143,90,0.06)" }}>
                        <div className="flex items-start gap-3">
                          {n.unread && <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#1E8F5A" }} />}
                          <div>
                            <p style={{ color: "#1B1B1B", fontSize: "13px", fontWeight: n.unread ? 600 : 400 }}>{n.text}</p>
                            <p style={{ color: "#6B7B73", fontSize: "11px", marginTop: "2px" }}>{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Avatar Dropdown */}
            <div ref={avatarRef} className="relative">
              <button
                onClick={() => { setAvatarOpen(!avatarOpen); setNotifOpen(false); }}
                className="flex items-center gap-2 cursor-pointer p-1 rounded-xl hover:bg-green-50 transition-colors"
              >
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold" style={{ background: "linear-gradient(135deg, #1E8F5A, #0F5D3E)" }}>
                  A
                </div>
                <ChevronDown size={14} color="#6B7B73" className="hidden sm:block" />
              </button>
              <AnimatePresence>
                {avatarOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-48 rounded-2xl overflow-hidden z-[9999]"
                    style={{ background: "white", boxShadow: "0 12px 40px rgba(15,93,62,0.15)", border: "1px solid rgba(30,143,90,0.12)" }}
                  >
                    <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(30,143,90,0.1)" }}>
                      <div style={{ fontWeight: 700, color: "#0F5D3E", fontSize: "13px" }}>Ahmad Faizal</div>
                      <div style={{ color: "#6B7B73", fontSize: "11px" }}>ahmad@email.com</div>
                    </div>
                    <Link to="/profile" onClick={() => setAvatarOpen(false)}>
                      <div className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer border-b" style={{ borderColor: "rgba(30,143,90,0.06)" }}>
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#F0F7F3" }}>
                          <User size={14} color="#1E8F5A" />
                        </div>
                        <span style={{ color: "#1B1B1B", fontSize: "13px", fontWeight: 600 }}>My Profile</span>
                      </div>
                    </Link>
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

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
