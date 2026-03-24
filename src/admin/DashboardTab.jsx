import { useStore } from "../context/StoreContext";
import { NavLink } from "react-router-dom";
import {
  MdReceipt, MdHourglassEmpty, MdInventory, MdAttachMoney,
  MdMessage, MdStorefront, MdImage, MdLocalOffer,
} from "react-icons/md";
import styles from "./DashboardTab.module.css";

export default function DashboardTab() {
  const { products, banners, offers, orders, messages } = useStore();
  const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "Pending").length;
  const unreadMsgs = messages.filter((m) => !m.read).length;

  const stats = [
    { label: "Total Orders",    value: orders.length,            Icon: MdReceipt,        color: "#ff6b35", link: "/admin/orders"   },
    { label: "Pending Orders",  value: pending,                  Icon: MdHourglassEmpty, color: "#f59e0b", link: "/admin/orders"   },
    { label: "Total Products",  value: products.length,          Icon: MdInventory,      color: "#2a9d8f", link: "/admin/products" },
    { label: "Revenue",         value: `₹${revenue.toFixed(0)}`, Icon: MdAttachMoney,    color: "#16a34a", link: "/admin/orders"   },
    { label: "Unread Messages", value: unreadMsgs,               Icon: MdMessage,        color: "#6a0572", link: "/admin/messages" },
  ];

  const categories = ["chips", "snacks", "nuts"];

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Dashboard</h2>
          <p className={styles.sub}>Welcome back! Here's what's happening in your store.</p>
        </div>
        <a href="/" target="_blank" rel="noreferrer" className={styles.viewBtn}>↗ View Store</a>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {stats.map((s) => (
          <NavLink to={s.link} key={s.label} className={styles.statCard} style={{ borderTop: `4px solid ${s.color}` }}>
            <div className={styles.statIcon} style={{ background: s.color + "22", color: s.color }}><s.Icon size={22} /></div>
            <div className={styles.statInfo}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </NavLink>
        ))}
      </div>

      <div className={styles.row}>
        {/* Recent Products */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Recent Products</h3>
            <NavLink to="/admin/products" className={styles.seeAll}>See all →</NavLink>
          </div>
          {products.slice(-5).reverse().map((p) => (
            <div key={p.id} className={styles.rowItem}>
              <img src={p.img} alt={p.name} className={styles.rowImg}
                onError={(e) => { e.target.style.display = "none"; }} />
              <div className={styles.rowInfo}>
                <strong>{p.name}</strong>
                <span>{p.category}</span>
              </div>
              <span className={styles.rowPrice}>₹{parseFloat(p.price).toFixed(2)}</span>
            </div>
          ))}
          {products.length === 0 && <p className={styles.empty}>No products yet.</p>}
        </div>

        {/* Category breakdown */}
        <div className={styles.card}>
          <div className={styles.cardHeader}><h3>Products by Category</h3></div>
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat).length;
            const pct = products.length ? Math.round((count / products.length) * 100) : 0;
            const colors = { chips: "#ff6b35", snacks: "#2a9d8f", nuts: "#e63946" };
            return (
              <div key={cat} className={styles.catRow}>
                <div className={styles.catLabel}>
                  <span style={{ textTransform: "capitalize" }}>{cat}</span>
                  <span>{count} items</span>
                </div>
                <div className={styles.barBg}>
                  <div className={styles.barFill} style={{ width: `${pct}%`, background: colors[cat] }} />
                </div>
              </div>
            );
          })}

          <div className={styles.cardHeader} style={{ marginTop: 24 }}><h3>Active Banners</h3></div>
          {banners.slice(0, 3).map((b) => (
            <div key={b.id} className={styles.rowItem}>
              <div className={styles.bannerDot} style={{ background: b.color }} />
              <div className={styles.rowInfo}>
                <strong>{b.title}</strong>
                <span>{b.subtitle || "No subtitle"}</span>
              </div>
            </div>
          ))}
          {banners.length === 0 && <p className={styles.empty}>No banners yet.</p>}
        </div>
      </div>

      {/* Recent Orders */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3>Recent Orders</h3>
          <NavLink to="/admin/orders" className={styles.seeAll}>See all →</NavLink>
        </div>
        {orders.length === 0 && <p className={styles.empty}>No orders yet.</p>}
        {orders.slice(0, 5).map((o) => (
          <div key={o.id} className={styles.rowItem}>
            <div className={styles.orderIcon}><MdReceipt size={20} color="#ff6b35" /></div>
            <div className={styles.rowInfo}>
              <strong>{o.customer.name}</strong>
              <span>{o.orderId} · {o.items.reduce((s,i)=>s+i.qty,0)} items</span>
            </div>
            <span className={styles.rowPrice}>₹{o.total.toFixed(2)}</span>
            <span className={styles.orderStatus} style={{
              background: o.status==="Pending"?"#fff8e1":o.status==="Delivered"?"#f0fdf4":"#e3f2fd",
              color: o.status==="Pending"?"#f59e0b":o.status==="Delivered"?"#16a34a":"#3b82f6"
            }}>{o.status}</span>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className={styles.card} style={{ marginTop: 0 }}>
        <div className={styles.cardHeader}><h3>Quick Actions</h3></div>
        <div className={styles.quickGrid}>
          <NavLink to="/admin/orders" className={styles.quickBtn} style={{ background: "#fff3ee", color: "#ff6b35" }}>
            <MdReceipt size={18} /> View Orders
          </NavLink>
          <NavLink to="/admin/messages" className={styles.quickBtn} style={{ background: "#f5eeff", color: "#6a0572" }}>
            <MdMessage size={18} /> Messages
          </NavLink>
          <NavLink to="/admin/products" className={styles.quickBtn} style={{ background: "#e8f8f5", color: "#2a9d8f" }}>
            <MdInventory size={18} /> Add Product
          </NavLink>
          <NavLink to="/admin/banners" className={styles.quickBtn} style={{ background: "#ffeef0", color: "#e63946" }}>
            <MdImage size={18} /> Add Banner
          </NavLink>
          <NavLink to="/admin/offers" className={styles.quickBtn} style={{ background: "#f0eeff", color: "#6a0572" }}>
            <MdLocalOffer size={18} /> Add Offer
          </NavLink>
        </div>
      </div>
    </div>
  );
}
