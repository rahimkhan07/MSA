import styles from "./About.module.css";

const STATS = [
  { value: "10+",  label: "Years of Trust"    },
  { value: "500+", label: "Products"          },
  { value: "50K+", label: "Happy Customers"   },
  { value: "100%", label: "Quality Assured"   },
];

const VALUES = [
  { icon: "🏆", title: "Premium Quality",   desc: "Every product is carefully sourced and quality-checked before it reaches you." },
  { icon: "🚚", title: "Fast Delivery",     desc: "We ensure your snacks arrive fresh and on time, every single order."           },
  { icon: "💰", title: "Best Prices",       desc: "Competitive pricing with regular offers so you always get the best deal."      },
  { icon: "🤝", title: "Customer First",    desc: "Your satisfaction is our priority. We're here for you at every step."          },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tag}>Who We Are</span>
          <h2 className={styles.title}>About MAS National Enterprises</h2>
          <p className={styles.subtitle}>
            We are a passionate team dedicated to bringing the finest chips, snacks, and nuts
            straight to your doorstep. From classic favourites to bold new flavours — we've got
            your cravings covered.
          </p>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.statBox}>
              <span className={styles.statVal}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Story + image */}
        <div className={styles.storyGrid}>
          <div className={styles.storyImg}>
            <img
              src="https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=700&q=80"
              alt="Our snack collection"
              loading="lazy"
            />
            <div className={styles.imgBadge}>
              <span>🍟</span>
              <p>Since 2014</p>
            </div>
          </div>
          <div className={styles.storyText}>
            <h3>Our Story</h3>
            <p>
              MAS National Enterprises started with a simple idea — make great snacks accessible
              to everyone. What began as a small local venture has grown into a trusted name
              across the region, serving thousands of happy customers every month.
            </p>
            <p>
              We partner directly with top manufacturers to bring you authentic flavours at
              unbeatable prices. Whether you're stocking up for a party, a road trip, or just
              a quiet evening at home — we have something for every occasion.
            </p>
            <a href="#products" className={styles.shopBtn}>Explore Products →</a>
          </div>
        </div>

        {/* Values */}
        <div className={styles.valuesGrid}>
          {VALUES.map((v) => (
            <div key={v.title} className={styles.valueCard}>
              <div className={styles.valueIcon}>{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
