import { useState } from "react";
import { useStore } from "../context/StoreContext";
import styles from "./AdminTab.module.css";

const CAT_IMGS = {
  chips: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80",
  snacks: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80",
  nuts: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80",
};
const DEFAULT_FORM = { name: "", price: "", img: "", category: "chips", badge: "" };

export default function ProductsTab() {
  const { products, setProducts } = useStore();
  const [form, setForm] = useState(DEFAULT_FORM);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const add = () => {
    const price = parseFloat(form.price);
    if (!form.name.trim() || isNaN(price) || price <= 0) return alert("Valid name and price required.");
    setProducts([...products, { ...form, price, id: Date.now(), img: form.img || CAT_IMGS[form.category] }]);
    setForm(DEFAULT_FORM);
  };

  const remove = (id) => {
    if (window.confirm("Delete this product?")) setProducts(products.filter((p) => p.id !== id));
  };

  const filtered = products.filter((p) => {
    const matchCat = filterCat === "all" || p.category === filterCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className={styles.wrap}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>📦 Products</h2>
          <p className={styles.pageSub}>Add, manage and remove products from your store.</p>
        </div>
        <span className={styles.countBadge}>{products.length} products</span>
      </div>
      <div className={styles.layout}>
        <div className={styles.formCard}>
          <h3>Add New Product</h3>
          <div className={styles.field}>
            <label>Product Name *</label>
            <input placeholder="e.g. Classic Lays" value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Price (₹) *</label>
            <input type="number" placeholder="e.g. 2.99" value={form.price} min="0" step="0.01" onChange={(e) => set("price", e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Category</label>
            <select value={form.category} onChange={(e) => set("category", e.target.value)}>
              <option value="chips">Chips</option>
              <option value="snacks">Snacks</option>
              <option value="nuts">Nuts</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Image URL <span className={styles.opt}>(optional)</span></label>
            <input placeholder="https://..." value={form.img} onChange={(e) => set("img", e.target.value)} />
          </div>
          {form.img && (
            <img src={form.img} alt="preview" className={styles.imgPreview}
              onError={(e) => { e.target.style.display = "none"; }} />
          )}
          <div className={styles.field}>
            <label>Badge <span className={styles.opt}>(optional)</span></label>
            <input placeholder="e.g. New, Hot, Sale" value={form.badge} onChange={(e) => set("badge", e.target.value)} />
          </div>
          <div className={styles.formActions}>
            <button className={styles.addBtn} style={{ width: "100%" }} onClick={add}>+ Add Product</button>
          </div>
        </div>

        <div className={styles.listWrap}>
          <div className={styles.listControls}>
            <input className={styles.searchInput} placeholder="🔍 Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className={styles.catFilter} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
              <option value="all">All Categories</option>
              <option value="chips">Chips</option>
              <option value="snacks">Snacks</option>
              <option value="nuts">Nuts</option>
            </select>
          </div>
          <h3 className={styles.listTitle}>Products ({filtered.length})</h3>
          {filtered.length === 0 && <div className={styles.emptyState}><span>📦</span><p>No products found.</p></div>}
          <div className={styles.productGrid}>
            {filtered.map((p) => (
              <div key={p.id} className={styles.productCard}>
                <img src={p.img || CAT_IMGS[p.category]} alt={p.name} className={styles.productCardImg}
                  onError={(e) => { e.target.src = CAT_IMGS[p.category]; }} />
                {p.badge && <span className={styles.productBadge}>{p.badge}</span>}
                <div className={styles.productCardInfo}>
                  <strong>{p.name}</strong>
                  <div className={styles.productMeta}>
                    <span className={styles.productCat}>{p.category}</span>
                    <span className={styles.productPrice}>₹{parseFloat(p.price).toFixed(2)}</span>
                  </div>
                  <button className={styles.deleteBtn} onClick={() => remove(p.id)}>🗑 Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
