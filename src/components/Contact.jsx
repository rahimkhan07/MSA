import { useState } from "react";
import { useStore } from "../context/StoreContext";
import styles from "./Contact.module.css";

const CONTACT_CHANNELS = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "+91 98765 43210",
    desc: "Chat with us instantly",
    color: "#25D366",
    bg: "#f0fdf4",
    href: "https://wa.me/919876543210",
  },
  {
    icon: EmailIcon,
    label: "Email",
    value: "info@masnational.com",
    desc: "We reply within 24 hours",
    color: "#ff6b35",
    bg: "#fff3ee",
    href: "mailto:info@masnational.com",
  },
  {
    icon: PhoneIcon,
    label: "Call Us",
    value: "+91 98765 43210",
    desc: "Mon – Sat, 9 AM – 7 PM",
    color: "#3b82f6",
    bg: "#eff6ff",
    href: "tel:+919876543210",
  },
];

export default function Contact() {
  const { addMessage } = useStore();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    addMessage(form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <span className={styles.tag}>Get In Touch</span>
          <h2 className={styles.title}>Contact Us</h2>
          <p className={styles.subtitle}>
            Have a question, bulk order enquiry, or just want to say hello?
            We'd love to hear from you.
          </p>
        </div>

        <div className={styles.grid}>

          {/* LEFT — channels */}
          <div className={styles.channels}>
            <h3>Reach Us Directly</h3>
            <p className={styles.channelsSub}>Pick your preferred way to connect with us.</p>

            {CONTACT_CHANNELS.map(({ icon: Icon, label, value, desc, color, bg, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className={styles.channelCard} style={{ "--ch-color": color, "--ch-bg": bg }}>
                <div className={styles.channelIcon} style={{ background: bg, color }}>
                  <Icon />
                </div>
                <div className={styles.channelInfo}>
                  <span className={styles.channelLabel}>{label}</span>
                  <strong className={styles.channelValue}>{value}</strong>
                  <span className={styles.channelDesc}>{desc}</span>
                </div>
                <div className={styles.channelArrow} style={{ color }}>→</div>
              </a>
            ))}

            {/* Map placeholder */}
            <div className={styles.mapBox}>
              <iframe
                title="MAS National Enterprises Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="180" style={{ border: 0, borderRadius: 12 }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT — form */}
          <div className={styles.formWrap}>
            <h3>Send Us a Message</h3>
            <p className={styles.channelsSub}>Fill in the form and we'll get back to you shortly.</p>

            {sent ? (
              <div className={styles.successMsg}>
                <span>🎉</span>
                <strong>Message Sent!</strong>
                <p>Thanks for reaching out. We'll reply soon.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Your Name</label>
                    <input placeholder="John Smith" value={form.name}
                      onChange={(e) => set("name", e.target.value)} required />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Email Address</label>
                    <input type="email" placeholder="john@email.com" value={form.email}
                      onChange={(e) => set("email", e.target.value)} required />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label>Message</label>
                  <textarea placeholder="Tell us how we can help you..." rows={5}
                    value={form.message} onChange={(e) => set("message", e.target.value)} required />
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Send Message →
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

/* SVG Icons */
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="M2 7l10 7 10-7"/>
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  );
}
