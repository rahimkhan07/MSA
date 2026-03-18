import { Link, useLocation } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { href: "#home",     label: "Home",    icon: HomeIcon     },
  { href: "#products", label: "Products",icon: ProductsIcon },
  { href: "#offers",   label: "Offers",  icon: OffersIcon   },
  { href: "#about",    label: "About",   icon: AboutIcon    },
  { href: "#contact",  label: "Contact", icon: ContactIcon  },
  { href: "#home",     label: "Cart",    icon: CartIcon, isCart: true },
  { to: "/admin",      label: "Admin",   icon: AdminIcon    },
];

export default function Navbar({ onCartOpen }) {
  const { cartCount } = useStore();
  const user = (() => { try { return JSON.parse(localStorage.getItem("sz_user")); } catch { return null; } })();

  return (
    <>
      {/* ── TOP NAVBAR (desktop) ── */}
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <img src="/logo.png" alt="MAS National Enterprises" className={styles.logoImg} />
        </div>
        <div className={styles.links}>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#offers">Offers</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <Link to="/admin" className={styles.adminLink}>🔒 Admin</Link>
        </div>
        <div className={styles.navRight}>
          {user && user.via !== "skip" && (
            <div className={styles.userChip} title={user.phone}>
              <span className={styles.userAvatar}>{user.name.charAt(0).toUpperCase()}</span>
              <span className={styles.userName}>{user.name.split(" ")[0]}</span>
            </div>
          )}
          <button className={styles.cartBtn} onClick={onCartOpen} aria-label="Open cart">
            🛒
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </button>
        </div>
      </nav>

      {/* ── BOTTOM NAV BAR (mobile only) ── */}
      <nav className={styles.bottomNav} role="navigation" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ href, to, label, icon: Icon, isCart }) => {
          if (isCart) {
            return (
              <button key={label} className={styles.bottomItem} onClick={onCartOpen} aria-label="Open cart">
                <span className={styles.bottomIconWrap}>
                  <Icon />
                  {cartCount > 0 && <span className={styles.bottomBadge}>{cartCount}</span>}
                </span>
                <span className={styles.bottomLabel}>Cart</span>
              </button>
            );
          }
          if (to) {
            return (
              <Link key={label} to={to} className={styles.bottomItem}>
                <span className={styles.bottomIconWrap}><Icon /></span>
                <span className={styles.bottomLabel}>{label}</span>
              </Link>
            );
          }
          return (
            <a key={label} href={href} className={styles.bottomItem}>
              <span className={styles.bottomIconWrap}><Icon /></span>
              <span className={styles.bottomLabel}>{label}</span>
            </a>
          );
        })}
      </nav>

      {/* spacer so content isn't hidden behind bottom nav on mobile */}
      <div className={styles.bottomSpacer} />
    </>
  );
}

/* ── SVG ICONS ── */
function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
      <path d="M9 21V12h6v9"/>
    </svg>
  );
}
function ProductsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <path d="M8 21h8M12 17v4"/>
    </svg>
  );
}
function OffersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  );
}
function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/>
    </svg>
  );
}
function AboutIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  );
}
function ContactIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  );
}
function AdminIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2"/>
      <path d="M7 11V7a5 5 0 0110 0v4"/>
    </svg>
  );
}
