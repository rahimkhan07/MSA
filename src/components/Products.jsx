import { useState } from "react";
import { useStore } from "../context/StoreContext";
import styles from "./Products.module.css";

const CATEGORIES = ["all", "chips", "snacks", "nuts"];

const fallbackImgs = {
  chips: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80",
  snacks: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80",
  nuts: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80",
};

export default function Products() {
  const { products, addToCart } = useStore();
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="products" className={styles.section}>
      <h2 className={styles.title}>🛍️ Our Products</h2>

      <div className={styles.filters}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`${styles.filterBtn} ${filter === cat ? styles.active : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.length === 0 && <p className={styles.empty}>No products found.</p>}
        {filtered.map((p) => (
          <div key={p.id} className={styles.card}>
            {p.badge && <span className={styles.badge}>{p.badge}</span>}
            <div className={styles.imgWrap}>
              <img
                src={p.img || fallbackImgs[p.category] || fallbackImgs.snacks}
                alt={p.name}
                loading="lazy"
                onError={(e) => { e.target.src = fallbackImgs[p.category] || fallbackImgs.snacks; }}
              />
            </div>
            <div className={styles.info}>
              <div className={styles.name}>{p.name}</div>
              <div className={styles.cat}>{p.category}</div>
              <div className={styles.footer}>
                <span className={styles.price}>₹{parseFloat(p.price).toFixed(2)}</span>
                <button className={styles.addBtn} onClick={() => addToCart(p)}>
                  🛒 Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
