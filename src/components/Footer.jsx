import { Link } from "react-router-dom";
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
                <WhatsAppIcon />
              </a>
              <a href="mailto:info@masnational.com" className={styles.social} aria-label="Email" style={{"--sc":"#ff6b35"}}>
                <EmailIcon />
              </a>
              <a href="tel:+919876543210" className={styles.social} aria-label="Phone" style={{"--sc":"#3b82f6"}}>
                <PhoneIcon />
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
                <span className={styles.contactIcon} style={{background:"#f0fdf4",color:"#25D366"}}><WhatsAppIcon /></span>
                <span>+91 98765 43210</span>
              </a>
              <a href="mailto:info@masnational.com" className={styles.contactItem}>
                <span className={styles.contactIcon} style={{background:"#fff3ee",color:"#ff6b35"}}><EmailIcon /></span>
                <span>info@masnational.com</span>
              </a>
              <a href="tel:+919876543210" className={styles.contactItem}>
                <span className={styles.contactIcon} style={{background:"#eff6ff",color:"#3b82f6"}}><PhoneIcon /></span>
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

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>;
}
function EmailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>;
}
function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>;
}
