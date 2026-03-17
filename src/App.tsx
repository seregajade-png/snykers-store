import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import DeliveryPage from './pages/DeliveryPage'
import ReturnsPage from './pages/ReturnsPage'
import SizeGuidePage from './pages/SizeGuidePage'
import AboutPage from './pages/AboutPage'
import ContactsPage from './pages/ContactsPage'
import PrivacyPage from './pages/PrivacyPage'
import OfferPage from './pages/OfferPage'
import PaymentPage from './pages/PaymentPage'
import BrandPage from './pages/BrandPage'
import SearchPage from './pages/SearchPage'
import GenderPage from './pages/GenderPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f5]">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/order/success" element={<OrderSuccessPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/returns" element={<ReturnsPage />} />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/offer" element={<OfferPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/brand/:slug" element={<BrandPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/men" element={<GenderPage />} />
          <Route path="/women" element={<GenderPage />} />
          <Route path="/men/catalog" element={<CatalogPage />} />
          <Route path="/women/catalog" element={<CatalogPage />} />
          <Route path="*" element={
            <div className="max-w-[1856px] mx-auto px-4 lg:px-8 py-20 text-center">
              <h1 className="text-[40px] font-bold text-[#2e2e2e] mb-4">404</h1>
              <p className="text-[16px] text-[#8f8f8f] mb-8">Страница не найдена</p>
              <a href="/" className="text-[#ff5a00] underline text-[14px] uppercase">На главную</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
export default App
