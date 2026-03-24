import { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdPhone, MdClose, MdCheckCircle } from "react-icons/md";
import styles from "./AuthModal.module.css";

const COUNTRY_CODES = [
  { code: "+91",  flag: "🇮🇳", name: "India" },
  { code: "+1",   flag: "🇺🇸", name: "USA" },
  { code: "+44",  flag: "🇬🇧", name: "UK" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "+92",  flag: "🇵🇰", name: "Pakistan" },
  { code: "+880", flag: "🇧🇩", name: "Bangladesh" },
];

export default function AuthModal() {
  const { showToast } = useStore();
  const [open, setOpen]       = useState(false);
  const [tab, setTab]         = useState("login");   // login | signup
  const [cc, setCc]           = useState("+91");
  const [phone, setPhone]     = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [name, setName]       = useState("");
  const [useWa, setUseWa]     = useState(false);     // toggle: phone or whatsapp
  const [err, setErr]         = useState("");
  const [done, setDone]       = useState(false);

  // Show on first visit (once per session)
  useEffect(() => {
    const alreadyAuthed = localStorage.getItem("sz_user");
    if (!alreadyAuthed) {
      const t = setTimeout(() => setOpen(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  const reset = () => { setErr(""); setPhone(""); setWaPhone(""); setName(""); setDone(false); };

  const switchTab = (t) => { setTab(t); reset(); };

  const validate = () => {
    const num = useWa ? waPhone : phone;
    if (tab === "signup" && !name.trim()) { setErr("Please enter your name."); return false; }
    if (!num.trim()) { setErr("Please enter your number."); return false; }
    if (!/^\d{7,15}$/.test(num.replace(/\s/g, ""))) { setErr("Enter a valid phone number."); return false; }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const num = useWa ? waPhone : phone;
    const user = {
      name: tab === "signup" ? name.trim() : (localStorage.getItem("sz_user") ? JSON.parse(localStorage.getItem("sz_user")).name : "Guest"),
      phone: `${cc}${num.replace(/\s/g, "")}`,
      via: useWa ? "whatsapp" : "phone",
      joinedAt: new Date().toISOString(),
    };
    localStorage.setItem("sz_user", JSON.stringify(user));
    setDone(true);
    showToast(tab === "signup" ? `Welcome, ${user.name}! 🎉` : "Welcome back! 👋");
    setTimeout(() => { setOpen(false); reset(); }, 1800);
  };

  const skip = () => {
    localStorage.setItem("sz_user", JSON.stringify({ name: "Guest", phone: "", via: "skip" }));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>

        {/* Close / Skip */}
        <button className={styles.skipBtn} onClick={skip} aria-label="Skip"><MdClose size={16} /></button>

        {/* Brand */}
        <div className={styles.brand}>
          <img src="/logo.png" alt="MAS National Enterprises" className={styles.logo} />
        </div>

        {done ? (
          <div className={styles.successWrap}>
            <div className={styles.successIcon}><MdCheckCircle size={56} color="#22c55e" /></div>
            <h3>{tab === "signup" ? `Welcome, ${name}!` : "Welcome back!"}</h3>
            <p>You're all set. Happy shopping!</p>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className={styles.tabs}>
              <button className={`${styles.tabBtn} ${tab === "login" ? styles.activeTab : ""}`}
                onClick={() => switchTab("login")}>Login</button>
              <button className={`${styles.tabBtn} ${tab === "signup" ? styles.activeTab : ""}`}
                onClick={() => switchTab("signup")}>Sign Up</button>
            </div>

            <p className={styles.tagline}>
              {tab === "login"
                ? "Sign in to track your orders and get exclusive deals."
                : "Create an account to enjoy a faster checkout experience."}
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>

              {/* Name — signup only */}
              {tab === "signup" && (
                <div className={styles.field}>
                  <label>Full Name</label>
                  <input
                    type="text" placeholder="Your name"
                    value={name} onChange={(e) => { setName(e.target.value); setErr(""); }}
                    autoComplete="name"
                  />
                </div>
              )}

              {/* Toggle: Phone / WhatsApp */}
              <div className={styles.toggleRow}>
                <button type="button"
                  className={`${styles.toggleBtn} ${!useWa ? styles.toggleActive : ""}`}
                  onClick={() => { setUseWa(false); setErr(""); }}>
                  <MdPhone size={15} style={{ verticalAlign: "middle", marginRight: 4 }} /> Phone
                </button>
                <button type="button"
                  className={`${styles.toggleBtn} ${useWa ? styles.toggleActive : ""}`}
                  onClick={() => { setUseWa(true); setErr(""); }}>
                  <IoLogoWhatsapp size={15} style={{ verticalAlign: "middle", marginRight: 4 }} /> WhatsApp
                </button>
              </div>

              {/* Phone input */}
              {!useWa && (
                <div className={styles.field}>
                  <label>Phone Number</label>
                  <div className={styles.phoneRow}>
                    <select className={styles.ccSelect} value={cc}
                      onChange={(e) => setCc(e.target.value)}>
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
                      ))}
                    </select>
                    <input
                      type="tel" placeholder="98765 43210"
                      value={phone} onChange={(e) => { setPhone(e.target.value); setErr(""); }}
                      autoComplete="tel" inputMode="numeric"
                    />
                  </div>
                </div>
              )}

              {/* WhatsApp input */}
              {useWa && (
                <div className={styles.field}>
                  <label>WhatsApp Number</label>
                  <div className={styles.phoneRow}>
                    <select className={styles.ccSelect} value={cc}
                      onChange={(e) => setCc(e.target.value)}>
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
                      ))}
                    </select>
                    <input
                      type="tel" placeholder="98765 43210"
                      value={waPhone} onChange={(e) => { setWaPhone(e.target.value); setErr(""); }}
                      autoComplete="tel" inputMode="numeric"
                    />
                  </div>
                  <span className={styles.waHint}>
                    <IoLogoWhatsapp size={13} style={{ verticalAlign: "middle", marginRight: 4, color: "#25D366" }} />
                    We'll send order updates on WhatsApp
                  </span>
                </div>
              )}

              {err && <div className={styles.errBox}>⚠️ {err}</div>}

              <button type="submit" className={styles.submitBtn}>
                {tab === "login" ? "Login →" : "Create Account →"}
              </button>
            </form>

            <button className={styles.guestBtn} onClick={skip}>
              Continue as Guest
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* SVG icons replaced by react-icons */
