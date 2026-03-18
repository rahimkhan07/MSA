import { useStore } from "../context/StoreContext";
import styles from "./Offers.module.css";

export default function Offers() {
  const { offers } = useStore();

  return (
    <section id="offers" className={styles.section}>
      <h2 className={styles.title}>🔥 Hot Offers</h2>
      <div className={styles.grid}>
        {offers.length === 0 && (
          <p className={styles.empty}>No offers right now. Check back soon!</p>
        )}
        {offers.map((o) => (
          <div key={o.id} className={styles.card} style={{ background: o.color }}>
            <div className={styles.circle} />
            <span className={styles.badge}>{o.badge}</span>
            <h3>{o.title}</h3>
            <p>{o.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
