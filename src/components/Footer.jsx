import { Link } from "react-router-dom";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail, MdPhone } from "react-icons/md";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.wave}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#1a1a2e"/>
        </svg>
      </div>

      <div className={styles.inner}>
        <div className={styles.grid}>

          {/* Brand col */}
          <div className={styles.col}>
            <img src="/logo.png" alt="MAS National Enterprises" className={styles.logo} />
            <p className={styles.tagline}>
              Your trusted destination for premium chips, snacks &amp; nuts.
              Quality you can taste, prices you'll love.
            </p>
            <div className={styles.socials}>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className={styles.social} aria-label="WhatsApp" style={{"--sc":"#25D366"}}>
                <IoLogoWhatsapp size={18} />
              </a>
              <a href="mailto:info@masnational.com" className={styles.social} aria-label="Email" style={{"--sc":"#ff6b35"}}>
                <MdEmail size={18} />
              </a>
              <a href="tel:+919876543210" className={styles.social} aria-label="Phone" style={{"--sc":"#3b82f6"}}>
                <MdPhone size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.col}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#offers">Offers</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className={styles.col}>
            <h4>Categories</h4>
            <ul>
              <li><a href="#products">🥔 Chips</a></li>
              <li><a href="#products">🍿 Snacks</a></li>
              <li><a href="#products">🥜 Nuts</a></li>
              <li><a href="#offers">🏷️ Offers &amp; Deals</a></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className={styles.col}>
            <h4>Contact Us</h4>
            <div className={styles.contactList}>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon} style={{background:"#f0fdf4",color:"#25D366"}}><IoLogoWhatsapp size={16} /></span>
                <span>+91 98765 43210</span>
              </a>
              <a href="mailto:info@masnational.com" className={styles.contactItem}>
                <span className={styles.contactIcon} style={{background:"#fff3ee",color:"#ff6b35"}}><MdEmail size={16} /></span>
                <span>info@masnational.com</span>
              </a>
              <a href="tel:+919876543210" className={styles.contactItem}>
                <span className={styles.contactIcon} style={{background:"#eff6ff",color:"#3b82f6"}}><MdPhone size={16} /></span>
                <span>+91 98765 43210</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p>© {year} MAS National Enterprises. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link to="/admin">Admin Panel</Link>
            <span>·</span>
            <a href="#home">Back to Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* SVG icons replaced by react-icons */
