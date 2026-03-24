import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail, MdPhone, MdSend } from "react-icons/md";
import styles from "./Contact.module.css";

const CONTACT_CHANNELS = [
  {
    Icon: IoLogoWhatsapp,
    label: "WhatsApp",
    value: "+91 98765 43210",
    desc: "Chat with us instantly",
    color: "#25D366",
    bg: "#f0fdf4",
    href: "https://wa.me/919876543210",
  },
  {
    Icon: MdEmail,
    label: "Email",
    value: "info@masnational.com",
    desc: "We reply within 24 hours",
    color: "#ff6b35",
    bg: "#fff3ee",
    href: "mailto:info@masnational.com",
  },
  {
    Icon: MdPhone,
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

            {CONTACT_CHANNELS.map(({ Icon, label, value, desc, color, bg, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className={styles.channelCard} style={{ "--ch-color": color, "--ch-bg": bg }}>
                <div className={styles.channelIcon} style={{ background: bg, color }}>
                  <Icon size={24} />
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
                  <MdSend style={{ marginRight: 6, verticalAlign: "middle" }} />
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

/* SVG icons replaced by react-icons */
