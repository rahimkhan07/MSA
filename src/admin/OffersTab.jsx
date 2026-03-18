import { useState } from "react";
import { useStore } from "../context/StoreContext";
import styles from "./AdminTab.module.css";

const DEFAULT_FORM = { title: "", desc: "", badge: "", color: "#e63946" };

export default function OffersTab() {
  const { offers, setOffers } = useStore();
  const [form, setForm] = useState(DEFAULT_FORM);
  const [preview, setPreview] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const add = () => {
    if (!form.title.trim()) return alert("Offer title is required.");
    setOffers([...offers, { ...form, id: Date.now() }]);
    setForm(DEFAULT_FORM); setPreview(false);
  };

  const remove = (id) => {
    if (window.confirm("Delete this offer?")) setOffers(offers.filter((o) => o.id !== id));
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>🏷️ Offers</h2>
          <p className={styles.pageSub}>Manage promotional offers displayed on your storefront.</p>
        </div>
        <span className={styles.countBadge}>{offers.length} active</span>
      </div>
      <div className={styles.layout}>
        <div className={styles.formCard}>
          <h3>Add New Offer</h3>
          <div className={styles.field}>
            <label>Title *</label>
            <input placeholder="e.g. Buy 2 Get 1 Free" value={form.title} onChange={(e) => set("title", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Description</label>
            <input placeholder="e.g. On all chips packs above $3" value={form.desc} onChange={(e) => set("desc", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Badge Text</label>
            <input placeholder="e.g. 50% OFF, HOT DEAL" value={form.badge} onChange={(e) => set("badge", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Card Color</label>
            <div className={styles.colorRow}>
              <input type="color" value={form.color} onChange={(e) => set("color", e.target.value)} className={styles.colorInput} />
              <span className={styles.colorHex}>{form.color}</span>
            </div>
          </div>
          <div className={styles.formActions}>
            <button className={styles.previewBtn} onClick={() => setPreview(!preview)}>
              {preview ? "Hide Preview" : "👁 Preview"}
            </button>
            <button className={styles.addBtn} onClick={add}>+ Add Offer</button>
          </div>
          {preview && (
            <div className={styles.offerPreview} style={{ background: form.color }}>
              <div className={styles.offerPreviewCircle} />
              {form.badge && <span className={styles.offerPreviewBadge}>{form.badge}</span>}
              <h4>{form.title || "Offer Title"}</h4>
              <p>{form.desc || "Description goes here"}</p>
            </div>
          )}
        </div>
        <div className={styles.listWrap}>
          <h3 className={styles.listTitle}>All Offers ({offers.length})</h3>
          {offers.length === 0 && <div className={styles.emptyState}><span>🏷️</span><p>No offers yet. Add one!</p></div>}
          {offers.map((o) => (
            <div key={o.id} className={styles.listCard}>
              <div className={styles.offerSwatch} style={{ background: o.color }}>
                <span>{o.badge || "OFFER"}</span>
              </div>
              <div className={styles.listCardInfo}>
                <strong>{o.title}</strong>
                <span>{o.desc || "No description"}</span>
              </div>
              <button className={styles.deleteBtn} onClick={() => remove(o.id)}>🗑</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
