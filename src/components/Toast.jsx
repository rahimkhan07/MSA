import { useStore } from "../context/StoreContext";
import styles from "./Toast.module.css";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className={`${styles.toast} ${toast ? styles.show : ""}`}>
      {toast}
    </div>
  );
}
