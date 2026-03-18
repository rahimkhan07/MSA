import { useState } from "react";
import { Routes, Route, NavLink, useNavigate, Navigate } from "react-router-dom";
import BannersTab from "../admin/BannersTab";
import OffersTab from "../admin/OffersTab";
import ProductsTab from "../admin/ProductsTab";
import DashboardTab from "../admin/DashboardTab";
import OrdersTab from "../admin/OrdersTab";
import MessagesTab from "../admin/MessagesTab";
import { useStore } from "../context/StoreContext";
import styles from "./AdminPage.module.css";

const ADMIN_USER = "snackadmin";
const ADMIN_PASS = "Snack@2026";

const NAV = [
  { to: "dashboard", icon: "📊", label: "Dashboard" },
  { to: "orders",    icon: "🧾", label: "Orders"    },
  { to: "messages",  icon: "✉️", label: "Messages"  },
  { to: "banners",   icon: "🖼️", label: "Banners"   },
  { to: "offers",    icon: "🏷️", label: "Offers"    },
  { to: "products",  icon: "📦", label: "Products"  },
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("sz_admin") === "1");
  const [user, setUser]     = useState("");
  const [pass, setPass]     = useState("");
  const [err,  setErr]      = useState("");
  const [showPass, setShowPass] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const { messages } = useStore();
  const unreadCount = messages.filter((m) => !m.read).length;

  const login = () => {
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      sessionStorage.setItem("sz_admin", "1");
      setAuthed(true);
      navigate("/admin/dashboard");
    } else {
      setErr("Invalid credentials.");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("sz_admin");
    setAuthed(false);
    setUser(""); setPass(""); setErr("");
  };

  if (!authed) return <LoginScreen user={user} setUser={setUser} pass={pass} setPass={setPass}
    showPass={showPass} setShowPass={setShowPass} err={err} login={login} styles={styles} />;

  return (
    <div className={styles.panel}>
      {/* Mobile top bar */}
      <div className={styles.mobileTopBar}>
        <button className={styles.drawerToggle} onClick={() => setDrawerOpen(true)}>☰</button>
        <span className={styles.mobileTitle}><img src="/logo.png" alt="MAS National Enterprises" className={styles.mobileLogoImg} /></span>
        <button className={styles.mobileLogout} onClick={logout}>⬅</button>
      </div>

      {/* Drawer overlay */}
      {drawerOpen && <div className={styles.drawerOverlay} onClick={() => setDrawerOpen(false)} />}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${drawerOpen ? styles.drawerOpen : ""}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.brand}>
            <img src="/logo.png" alt="MAS National Enterprises" className={styles.sidebarLogo} />
          </div>
          <button className={styles.closeDrawer} onClick={() => setDrawerOpen(false)}>✕</button>
        </div>
        <div className={styles.adminBadge}>
          <div className={styles.avatar}>A</div>
          <div>
            <div className={styles.adminName}>Administrator</div>
            <div className={styles.adminRole}>Super Admin</div>
          </div>
        </div>
        <nav className={styles.nav}>
          {NAV.map(({ to, icon, label }) => (
            <NavLink key={to} to={`/admin/${to}`}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}
              onClick={() => setDrawerOpen(false)}>
              <span className={styles.navIcon}>{icon}</span>
              <span>{label}</span>
              {to === "messages" && unreadCount > 0 && (
                <span className={styles.navBadge}>{unreadCount}</span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <a href="/" className={styles.viewSite} target="_blank" rel="noreferrer">↗ View Store</a>
          <button className={styles.logoutBtn} onClick={logout}>⬅ Logout</button>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <Routes>
          <Route path="dashboard" element={<DashboardTab />} />
          <Route path="orders"    element={<OrdersTab />} />
          <Route path="messages"  element={<MessagesTab />} />
          <Route path="banners"   element={<BannersTab />} />
          <Route path="offers"    element={<OffersTab />} />
          <Route path="products"  element={<ProductsTab />} />
          <Route path="*"         element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function LoginScreen({ user, setUser, pass, setPass, showPass, setShowPass, err, login, styles }) {
  return (
    <div className={styles.loginScreen}>
      <div className={styles.loginLeft}>
        <div className={styles.loginBrand}>
          <img src="/logo.png" alt="MAS National Enterprises" className={styles.loginLogo} />
        </div>
        <h1>Welcome back,<br/>Admin 👋</h1>
        <p>Manage your store, products, banners and offers all in one place.</p>
      </div>
      <div className={styles.loginRight}>
        <div className={styles.loginBox}>
          <h2>Admin Login</h2>
          <p className={styles.loginSub}>Sign in to your dashboard</p>
          <div className={styles.inputGroup}>
            <label>Username</label>
            <input type="text" placeholder="Enter username" value={user}
              onChange={(e) => setUser(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()} />
          </div>
          <div className={styles.inputGroup}>
            <label>Password</label>
            <div className={styles.passWrap}>
              <input type={showPass ? "text" : "password"} placeholder="Enter password" value={pass}
                onChange={(e) => setPass(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && login()} />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          {err && <div className={styles.errBox}>⚠️ {err}</div>}
          <button className={styles.loginBtn} onClick={login}>Login to Dashboard →</button>
          <div className={styles.loginHint}>
            <span>🔑</span> Username: <strong>snackadmin</strong> &nbsp;|&nbsp; Password: <strong>Snack@2026</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
