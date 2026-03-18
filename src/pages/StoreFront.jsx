import { useState } from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Offers from "../components/Offers";
import Products from "../components/Products";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Cart from "../components/Cart";
import AuthModal from "../components/AuthModal";

export default function StoreFront() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div>
      <AuthModal />
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <Banner />
      <Offers />
      <Products />
      <About />
      <Contact />
      <Footer />
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
