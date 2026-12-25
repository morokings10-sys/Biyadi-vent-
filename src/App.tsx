import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { LangProvider } from "@/i18n/LangContext";
import { CartProvider } from "@/context/CartContext";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import ProductPage from "@/pages/Product";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";

function ScrollManager() {
  const loc = useLocation();
  useEffect(() => {
    const id = (loc.state as { scrollTo?: string } | null)?.scrollTo;
    if (id) {
      const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 90);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.key, loc.state]);
  return null;
}

export default function App() {
  return (
    <LangProvider>
      <CartProvider>
        <HashRouter>
          <ScrollManager />
          <a href="#main" className="sr-only z-[60] rounded bg-caramel px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:start-2 focus:top-2">
            Aller au contenu / تخطى
          </a>
          <Header />
          <main id="main" className="min-h-screen pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/boutique" element={<Shop />} />
              <Route path="/produit/:id" element={<ProductPage />} />
              <Route path="/panier" element={<Cart />} />
              <Route path="/commande" element={<Checkout />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <MobileBar />
        </HashRouter>
      </CartProvider>
    </LangProvider>
  );
}
