import { Routes, Route } from "react-router-dom";
import StoreFront from "./pages/StoreFront";
import AdminPage from "./pages/AdminPage";
import Toast from "./components/Toast";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<StoreFront />} />
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
      <Toast />
    </>
  );
}
