import { useState } from "react";
import { useStore } from "../context/StoreContext";
import {
  MdShoppingCart, MdShoppingBag, MdClose, MdDelete,
  MdArrowBack, MdCheckCircle, MdListAlt,
} from "react-icons/md";
import styles from "./Cart.module.css";

const EMPTY_FORM = { name: "", phone: "", address: "" };

export default function Cart({ open, onClose }) {
  const { cart, removeFromCart, changeQty, cartTotal, placeOrder } = useStore();
  const [step, setStep]   = useState("cart");   // "cart" | "checkout" | "success"
  const [form, setForm]   = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Full name is required";
    if (!form.phone.trim())   e.phone   = "Phone number is required";
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (!form.address.trim()) e.address = "Delivery address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;
    const id = placeOrder(form, cart, cartTotal);
    setOrderId(id);
    setStep("success");
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleClose = () => {
    setStep("cart");
    setForm(EMPTY_FORM);
    setErrors({});
    onClose();
  };

  return (
    <>
      <div className={`${styles.overlay} ${open ? styles.open : ""}`} onClick={handleClose} />
      <aside className={`${styles.sidebar} ${open ? styles.open : ""}`}>

        {/* ── CART STEP ── */}
        {step === "cart" && (
          <>
            <div className={styles.header}>
              <h3><MdShoppingCart style={{ verticalAlign: "middle", marginRight: 6 }} />Your Cart</h3>
              <button onClick={handleClose} aria-label="Close"><MdClose size={20} /></button>
            </div>
            <div className={styles.items}>
              {cart.length === 0 ? (
                <div className={styles.empty}><MdShoppingBag size={48} /><p>Your cart is empty</p></div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className={styles.item}>
                    <div className={styles.itemImg}>
                      <img src={item.img || "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=80&q=60"}
                        alt={item.name} onError={(e) => { e.target.style.display = "none"; }} />
                    </div>
                    <div className={styles.itemInfo}>
                      <div className={styles.itemName}>{item.name}</div>
                      <div className={styles.itemPrice}>₹{(item.price * item.qty).toFixed(2)}</div>
                    </div>
                    <div className={styles.controls}>
                      <button className={styles.qtyBtn} onClick={() => changeQty(item.id, -1)}>−</button>
                      <span className={styles.qty}>{item.qty}</span>
                      <button className={styles.qtyBtn} onClick={() => changeQty(item.id, 1)}>+</button>
                      <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}><MdDelete size={16} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.total}>Total: <strong>₹{cartTotal.toFixed(2)}</strong></div>
                <button className={styles.checkoutBtn} onClick={() => setStep("checkout")}>
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </>
        )}

        {/* ── CHECKOUT STEP ── */}
        {step === "checkout" && (
          <>
            <div className={styles.header}>
              <button className={styles.backBtn} onClick={() => setStep("cart")}><MdArrowBack size={18} /> Back</button>
              <h3>Checkout</h3>
              <button onClick={handleClose}><MdClose size={20} /></button>
            </div>
            <div className={styles.items}>
              {/* Order summary */}
              <div className={styles.summaryBox}>
                <div className={styles.summaryTitle}>Order Summary</div>
                {cart.map((item) => (
                  <div key={item.id} className={styles.summaryRow}>
                    <span>{item.name} × {item.qty}</span>
                    <span>₹{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                <div className={styles.summaryTotal}>
                  <span>Total</span><span>₹{cartTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Customer form */}
              <div className={styles.formSection}>
                <div className={styles.formTitle}><MdListAlt style={{ verticalAlign: "middle", marginRight: 6 }} />Delivery Details</div>

                <div className={styles.formGroup}>
                  <label>Full Name *</label>
                  <input placeholder="e.g. John Smith" value={form.name}
                    onChange={(e) => set("name", e.target.value)} />
                  {errors.name && <span className={styles.fieldErr}>{errors.name}</span>}
                </div>

                <div className={styles.formGroup}>
                  <label>Phone Number *</label>
                  <input placeholder="e.g. +1 234 567 8900" value={form.phone}
                    onChange={(e) => set("phone", e.target.value)} />
                  {errors.phone && <span className={styles.fieldErr}>{errors.phone}</span>}
                </div>

                <div className={styles.formGroup}>
                  <label>Delivery Address *</label>
                  <textarea placeholder="Street, City, State, ZIP" value={form.address}
                    onChange={(e) => set("address", e.target.value)} rows={3} />
                  {errors.address && <span className={styles.fieldErr}>{errors.address}</span>}
                </div>
              </div>
            </div>
            <div className={styles.footer}>
              <button className={styles.checkoutBtn} onClick={handlePlaceOrder}>
                Place Order — ₹{cartTotal.toFixed(2)} →
              </button>
            </div>
          </>
        )}

        {/* ── SUCCESS STEP ── */}
        {step === "success" && (
          <>
            <div className={styles.header}>
              <h3>Order Placed</h3>
              <button onClick={handleClose}><MdClose size={20} /></button>
            </div>
            <div className={styles.successWrap}>
              <div className={styles.successIcon}><MdCheckCircle size={64} color="#22c55e" /></div>
              <h3>Thank you!</h3>
              <p>Your order has been placed successfully.</p>
              <div className={styles.orderIdBox}>
                Order ID: <strong>{orderId}</strong>
              </div>
              <p className={styles.successNote}>We'll deliver your snacks soon!</p>
              <button className={styles.checkoutBtn} onClick={handleClose}>Continue Shopping</button>
            </div>
          </>
        )}

      </aside>
    </>
  );
}
