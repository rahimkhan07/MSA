import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import {
  MdHome, MdStorefront, MdLocalOffer, MdInfoOutline,
  MdPhone, MdShoppingCart, MdLock,
} from "react-icons/md";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { href: "#home",     label: "Home",     Icon: MdHome         },
  { href: "#products", label: "Products", Icon: MdStorefront   },
  { href: "#offers",   label: "Offers",   Icon: MdLocalOffer   },
  { href: "#about",    label: "About",    Icon: MdInfoOutline  },
  // { href: "#contact",  label: "Contact",  Icon: MdPhone        },
  { href: "#home",     label: "Cart",     Icon: MdShoppingCart, isCart: true },
  { to: "/admin",      label: "Admin",    Icon: MdLock         },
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
          <Link to="/admin" className={styles.adminLink}><MdLock style={{ verticalAlign: "middle", marginRight: 4 }} />Admin</Link>
        </div>
        <div className={styles.navRight}>
          {user && user.via !== "skip" && (
            <div className={styles.userChip} title={user.phone}>
              <span className={styles.userAvatar}>{user.name.charAt(0).toUpperCase()}</span>
              <span className={styles.userName}>{user.name.split(" ")[0]}</span>
            </div>
          )}
          <button className={styles.cartBtn} onClick={onCartOpen} aria-label="Open cart">
            <MdShoppingCart size={24} />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </button>
        </div>
      </nav>

      {/* ── BOTTOM NAV BAR (mobile only) ── */}
      <nav className={styles.bottomNav} role="navigation" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ href, to, label, Icon, isCart }) => {
          if (isCart) {
            return (
              <button key={label} className={styles.bottomItem} onClick={onCartOpen} aria-label="Open cart">
                <span className={styles.bottomIconWrap}>
                  <Icon size={22} />
                  {cartCount > 0 && <span className={styles.bottomBadge}>{cartCount}</span>}
                </span>
                <span className={styles.bottomLabel}>Cart</span>
              </button>
            );
          }
          if (to) {
            return (
              <Link key={label} to={to} className={styles.bottomItem}>
                <span className={styles.bottomIconWrap}><Icon size={22} /></span>
                <span className={styles.bottomLabel}>{label}</span>
              </Link>
            );
          }
          return (
            <a key={label} href={href} className={styles.bottomItem}>
              <span className={styles.bottomIconWrap}><Icon size={22} /></span>
              <span className={styles.bottomLabel}>{label}</span>
            </a>
          );
        })}
      </nav>

      {/* spacer so content isn't hidden behind bottom nav on mobile */}
      <div className={styles.bottomSpacer} />

      {/* ── FLOATING CART BTN (mobile only) ── */}
      <button
        className={styles.fabCart}
        onClick={onCartOpen}
        aria-label="Open cart"
      >
        <MdShoppingCart size={26} />
        {cartCount > 0 && <span className={styles.fabBadge}>{cartCount}</span>}
      </button>
    </>
  );
}
