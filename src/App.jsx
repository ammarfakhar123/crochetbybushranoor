import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import InquiryBagDrawer from "./components/InquiryBagDrawer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AboutPage from "./pages/AboutPage";
import CustomOrdersPage from "./pages/CustomOrdersPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState([]);

  const handleAddToBag = (product) => {
    setBagItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setBagItems((prev) =>
        prev.filter((entry) => entry.product.id !== productId)
      );
      return;
    }
    setBagItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId
          ? { ...entry, quantity: nextQty }
          : entry
      )
    );
  };

  const handleRemoveFromBag = (productId) => {
    setBagItems((prev) =>
      prev.filter((entry) => entry.product.id !== productId)
    );
  };

  const handleClearBag = () => setBagItems([]);

  const totalBagCount = bagItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FEFCF0] text-[#2F1D21] relative">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar bagCount={totalBagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                bagItems={bagItems}
                onAddToBag={handleAddToBag}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <ShopPage
                bagItems={bagItems}
                onAddToBag={handleAddToBag}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route
            path="/categories/:categoryId"
            element={
              <CategoryDetailPage
                bagItems={bagItems}
                onAddToBag={handleAddToBag}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route
            path="/product/:productId"
            element={
              <ProductDetailPage
                bagItems={bagItems}
                onAddToBag={handleAddToBag}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/custom-orders" element={<CustomOrdersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <ProductModal
        product={quickViewProduct}
        inBag={
          quickViewProduct
            ? bagItems.some((entry) => entry.product.id === quickViewProduct.id)
            : false
        }
        onAddToBag={handleAddToBag}
        onClose={() => setQuickViewProduct(null)}
      />

      <InquiryBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromBag}
        onClear={handleClearBag}
      />
    </div>
  );
}
