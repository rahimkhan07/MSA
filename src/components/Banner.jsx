import { useState, useEffect, useCallback } from "react";
import { useStore } from "../context/StoreContext";
import styles from "./Banner.module.css";

export default function Banner() {
  const { banners } = useStore();
  const [current, setCurrent] = useState(0);
  const total = banners.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = () => setCurrent((c) => (c - 1 + total) % total);

  useEffect(() => {
    if (!total) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [next, total]);

  if (!total) return null;

  const b = banners[current];

  return (
    <section id="home" className={styles.bannerSection}>
      <div
        className={styles.slide}
        style={{
          backgroundImage: b.img ? `url(${b.img})` : "none",
          background: b.img ? undefined : `linear-gradient(135deg, ${b.color}, ${shadeColor(b.color, -40)})`,
        }}
      >
        {b.img && <div className={styles.overlay} />}
        <div className={styles.content}>
          <h1>{b.title}</h1>
          <p>{b.subtitle}</p>
          <a href="#products" className={styles.shopBtn}>Shop Now →</a>
        </div>
      </div>

      <button className={`${styles.navBtn} ${styles.prev}`} onClick={prev} aria-label="Previous">‹</button>
      <button className={`${styles.navBtn} ${styles.next}`} onClick={next} aria-label="Next">›</button>

      <div className={styles.dots}>
        {banners.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.active : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function shadeColor(hex, pct) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + pct));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + pct));
  const b = Math.min(255, Math.max(0, (num & 0xff) + pct));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
