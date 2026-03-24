import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { MdReceipt, MdDelete, MdClose, MdPerson, MdInventory } from "react-icons/md";
import styles from "./OrdersTab.module.css";

const STATUS_COLORS = {
  Pending:   { bg: "#fff8e1", color: "#f59e0b" },
  Confirmed: { bg: "#e8f5e9", color: "#22c55e" },
  Shipped:   { bg: "#e3f2fd", color: "#3b82f6" },
  Delivered: { bg: "#f0fdf4", color: "#16a34a" },
  Cancelled: { bg: "#fff0f0", color: "#e63946" },
};
const STATUSES = Object.keys(STATUS_COLORS);

export default function OrdersTab() {
  const { orders, updateOrderStatus, deleteOrder } = useStore();
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    const matchStatus = filterStatus === "All" || o.status === filterStatus;
    const q = search.toLowerCase();
    const matchSearch =
      o.orderId.toLowerCase().includes(q) ||
      o.customer.name.toLowerCase().includes(q) ||
      o.customer.phone.includes(q);
    return matchStatus && matchSearch;
  });

  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);

  return (
    <div className={styles.wrap}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}><MdReceipt style={{ verticalAlign: "middle", marginRight: 8 }} />Orders</h2>
          <p className={styles.pageSub}>View and manage all customer orders.</p>
        </div>
        <div className={styles.headerStats}>
          <div className={styles.hStat}>
            <span>{orders.length}</span><label>Total Orders</label>
          </div>
          <div className={styles.hStat}>
            <span>{orders.filter((o) => o.status === "Pending").length}</span><label>Pending</label>
          </div>
          <div className={styles.hStat}>
            <span>₹{revenue.toFixed(2)}</span><label>Revenue</label>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <input className={styles.search} placeholder="🔍 Search by order ID, name or phone..."
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className={styles.statusFilters}>
          {["All", ...STATUSES].map((s) => (
            <button key={s}
              className={`${styles.filterChip} ${filterStatus === s ? styles.activeChip : ""}`}
              style={filterStatus === s && s !== "All" ? { background: STATUS_COLORS[s]?.bg, color: STATUS_COLORS[s]?.color, borderColor: STATUS_COLORS[s]?.color } : {}}
              onClick={() => setFilterStatus(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <MdReceipt size={48} color="#ddd" />
          <p>{orders.length === 0 ? "No orders yet. Orders will appear here after customers checkout." : "No orders match your filter."}</p>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className={styles.row}>
                  <td><span className={styles.orderId}>{order.orderId}</span></td>
                  <td><span className={styles.customerName}>{order.customer.name}</span></td>
                  <td className={styles.phone}>{order.customer.phone}</td>
                  <td className={styles.itemCount}>{order.items.reduce((s, i) => s + i.qty, 0)} items</td>
                  <td><strong className={styles.total}>₹{order.total.toFixed(2)}</strong></td>
                  <td className={styles.date}>{new Date(order.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                  <td>
                    <select
                      className={styles.statusSelect}
                      value={order.status}
                      style={{ background: STATUS_COLORS[order.status]?.bg, color: STATUS_COLORS[order.status]?.color }}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.viewBtn} onClick={() => setSelected(order)}>View</button>
                      <button className={styles.delBtn} onClick={() => { if (window.confirm("Delete this order?")) deleteOrder(order.id); }}><MdDelete size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ORDER DETAIL MODAL */}
      {selected && <OrderModal order={selected} onClose={() => setSelected(null)} onStatusChange={updateOrderStatus} />}
    </div>
  );
}

function OrderModal({ order, onClose, onStatusChange }) {
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div>
            <h3>Order Details</h3>
            <span className={styles.modalOrderId}>{order.orderId}</span>
          </div>
          <button className={styles.modalClose} onClick={onClose}><MdClose size={16} /></button>
        </div>

        <div className={styles.modalBody}>
          {/* Customer Info */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}><MdPerson style={{ verticalAlign: "middle", marginRight: 6 }} />Customer Information</div>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <label>Full Name</label>
                <span>{order.customer.name}</span>
              </div>
              <div className={styles.infoItem}>
                <label>Phone Number</label>
                <span>{order.customer.phone}</span>
              </div>
              <div className={`${styles.infoItem} ${styles.fullWidth}`}>
                <label>Delivery Address</label>
                <span>{order.customer.address}</span>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}><MdInventory style={{ verticalAlign: "middle", marginRight: 6 }} />Order Items</div>
            <div className={styles.itemsList}>
              {order.items.map((item) => (
                <div key={item.id} className={styles.modalItem}>
                  <img src={item.img} alt={item.name} className={styles.modalItemImg}
                    onError={(e) => { e.target.style.display = "none"; }} />
                  <div className={styles.modalItemInfo}>
                    <strong>{item.name}</strong>
                    <span style={{ textTransform: "capitalize" }}>{item.category}</span>
                  </div>
                  <div className={styles.modalItemQty}>× {item.qty}</div>
                  <div className={styles.modalItemPrice}>₹{(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className={styles.modalTotal}>
              <span>Order Total</span>
              <strong>₹{order.total.toFixed(2)}</strong>
            </div>
          </div>

          {/* Status & Meta */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}><MdReceipt style={{ verticalAlign: "middle", marginRight: 6 }} />Order Info</div>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <label>Order Date</label>
                <span>{new Date(order.date).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</span>
              </div>
              <div className={styles.infoItem}>
                <label>Update Status</label>
                <select className={styles.modalStatusSelect} value={order.status}
                  onChange={(e) => onStatusChange(order.id, e.target.value)}>
                  {["Pending","Confirmed","Shipped","Delivered","Cancelled"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
