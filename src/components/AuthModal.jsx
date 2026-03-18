import { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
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
        <button className={styles.skipBtn} onClick={skip} aria-label="Skip">✕</button>

        {/* Brand */}
        <div className={styles.brand}>
          <img src="/logo.png" alt="MAS National Enterprises" className={styles.logo} />
        </div>

        {done ? (
          <div className={styles.successWrap}>
            <div className={styles.successIcon}>🎉</div>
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
                  📞 Phone
                </button>
                <button type="button"
                  className={`${styles.toggleBtn} ${useWa ? styles.toggleActive : ""}`}
                  onClick={() => { setUseWa(true); setErr(""); }}>
                  <WhatsAppIcon /> WhatsApp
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
                    <WhatsAppIcon /> We'll send order updates on WhatsApp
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

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" style={{ verticalAlign: "middle", marginRight: 4 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
