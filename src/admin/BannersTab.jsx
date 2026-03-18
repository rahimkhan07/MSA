import { useState } from "react";
import { useStore } from "../context/StoreContext";
import styles from "./AdminTab.module.css";

const DEFAULT_FORM = { title: "", subtitle: "", img: "", color: "#ff6b35" };

export default function BannersTab() {
  const { banners, setBanners } = useStore();
  const [form, setForm] = useState(DEFAULT_FORM);
  const [preview, setPreview] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const add = () => {
    if (!form.title.trim()) return alert("Banner title is required.");
    setBanners([...banners, { ...form, id: Date.now() }]);
    setForm(DEFAULT_FORM); setPreview(false);
  };

  const remove = (id) => {
    if (window.confirm("Delete this banner?")) setBanners(banners.filter((b) => b.id !== id));
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>🖼️ Banners</h2>
          <p className={styles.pageSub}>Control the hero banners shown on your storefront.</p>
        </div>
        <span className={styles.countBadge}>{banners.length} active</span>
      </div>
      <div className={styles.layout}>
        <div className={styles.formCard}>
          <h3>Add New Banner</h3>
          <div className={styles.field}>
            <label>Title *</label>
            <input placeholder="e.g. Crunch Time!" value={form.title} onChange={(e) => set("title", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Subtitle</label>
            <input placeholder="e.g. Explore our premium chips" value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Image URL <span className={styles.opt}>(optional)</span></label>
            <input placeholder="https://..." value={form.img} onChange={(e) => set("img", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Background Color</label>
            <div className={styles.colorRow}>
              <input type="color" value={form.color} onChange={(e) => set("color", e.target.value)} className={styles.colorInput} />
              <span className={styles.colorHex}>{form.color}</span>
            </div>
          </div>
          <div className={styles.formActions}>
            <button className={styles.previewBtn} onClick={() => setPreview(!preview)}>
              {preview ? "Hide Preview" : "👁 Preview"}
            </button>
            <button className={styles.addBtn} onClick={add}>+ Add Banner</button>
          </div>
          {preview && (
            <div className={styles.bannerPreview}
              style={{ background: form.img ? `url(${form.img}) center/cover` : `linear-gradient(135deg, ${form.color}, #1a1a2e)` }}>
              <div className={styles.previewOverlay} />
              <div className={styles.previewContent}>
                <h4>{form.title || "Banner Title"}</h4>
                <p>{form.subtitle || "Subtitle goes here"}</p>
              </div>
            </div>
          )}
        </div>
        <div className={styles.listWrap}>
          <h3 className={styles.listTitle}>All Banners ({banners.length})</h3>
          {banners.length === 0 && <div className={styles.emptyState}><span>🖼️</span><p>No banners yet. Add one!</p></div>}
          {banners.map((b, i) => (
            <div key={b.id} className={styles.listCard}>
              <div className={styles.listCardPreview}
                style={{ background: b.img ? `url(${b.img}) center/cover` : `linear-gradient(135deg, ${b.color}, #1a1a2e)` }}>
                <div className={styles.previewOverlay} />
                <span className={styles.slideNum}>#{i + 1}</span>
              </div>
              <div className={styles.listCardInfo}>
                <strong>{b.title}</strong>
                <span>{b.subtitle || "No subtitle"}</span>
                <div className={styles.colorChip} style={{ background: b.color }}>{b.color}</div>
              </div>
              <button className={styles.deleteBtn} onClick={() => remove(b.id)}>🗑</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
