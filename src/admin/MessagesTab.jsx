import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { MdEmail, MdDelete, MdClose, MdReply } from "react-icons/md";
import styles from "./MessagesTab.module.css";
import tabStyles from "./AdminTab.module.css";

export default function MessagesTab() {
  const { messages, markMessageRead, deleteMessage } = useStore();
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState("all"); // all | unread | read
  const [selected, setSelected] = useState(null);

  const filtered = messages.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" ||
      (filter === "unread" && !m.read) ||
      (filter === "read" && m.read);
    return matchSearch && matchFilter;
  });

  const unreadCount = messages.filter((m) => !m.read).length;

  const openMessage = (msg) => {
    setSelected(msg);
    if (!msg.read) markMessageRead(msg.id);
  };

  const handleDelete = (id) => {
    deleteMessage(id);
    if (selected?.id === id) setSelected(null);
  };

  const fmt = (iso) =>
    new Date(iso).toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });

  return (
    <div className={tabStyles.wrap}>
      <div className={tabStyles.pageHeader}>
        <div>
          <div className={tabStyles.pageTitle}>Messages</div>
          <div className={tabStyles.pageSub}>Contact form submissions from your website visitors.</div>
        </div>
        <span className={tabStyles.countBadge}>
          {unreadCount > 0 ? `${unreadCount} Unread` : `${messages.length} Total`}
        </span>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <input
          className={tabStyles.searchInput}
          placeholder="Search by name, email or message…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={tabStyles.catFilter}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Messages</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className={tabStyles.emptyState}>
          <MdEmail size={48} color="#ddd" />
          <p>{messages.length === 0 ? "No messages yet. They'll appear here when visitors contact you." : "No messages match your search."}</p>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={`${styles.msgCard} ${!msg.read ? styles.unread : ""}`}
              onClick={() => openMessage(msg)}
            >
              <div className={styles.avatar}>{msg.name.charAt(0).toUpperCase()}</div>
              <div className={styles.msgInfo}>
                <div className={styles.msgTop}>
                  <strong className={styles.msgName}>{msg.name}</strong>
                  {!msg.read && <span className={styles.unreadDot} />}
                  <span className={styles.msgDate}>{fmt(msg.date)}</span>
                </div>
                <div className={styles.msgEmail}>{msg.email}</div>
                <div className={styles.msgPreview}>{msg.message}</div>
              </div>
              <button
                className={styles.delBtn}
                onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                title="Delete"
              ><MdDelete size={16} /></button>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className={styles.modalOverlay} onClick={() => setSelected(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalAvatar}>{selected.name.charAt(0).toUpperCase()}</div>
              <div>
                <strong className={styles.modalName}>{selected.name}</strong>
                <div className={styles.modalEmail}>{selected.email}</div>
              </div>
              <button className={styles.modalClose} onClick={() => setSelected(null)}><MdClose size={16} /></button>
            </div>
            <div className={styles.modalDate}>{fmt(selected.date)}</div>
            <div className={styles.modalMsg}>{selected.message}</div>
            <div className={styles.modalActions}>
              <a
                href={`mailto:${selected.email}?subject=Re: Your message to MAS National Enterprises`}
                className={styles.replyBtn}
              >
                <MdReply size={15} style={{ verticalAlign: "middle", marginRight: 5 }} />Reply via Email
              </a>
              <button
                className={styles.modalDelBtn}
                onClick={() => handleDelete(selected.id)}
              >
                <MdDelete size={15} style={{ verticalAlign: "middle", marginRight: 5 }} />Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
