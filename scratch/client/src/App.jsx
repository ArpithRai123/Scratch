import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import PremiumNavbar from './components/PremiumNavbar';
import PremiumFooter from './components/PremiumFooterV2';
import ScrollToTop from './components/ScrollToTop';
import PremiumWhatsAppWidget from './components/PremiumWhatsAppWidget';
import HomePremium from './pages/HomePremiumRefined';
import ProductsPremium from './pages/ProductsPremiumV2';
import CatalogPremium from './pages/CatalogPremium';
import ProductDetailsPremium from './pages/ProductDetailsPremiumV2';
import AboutPremium from './pages/AboutPremiumV2';
import ContactPremium from './pages/ContactPremiumV2';
import AdminDashboardPremium from './pages/AdminDashboardPremium';

const AppLayout = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <PremiumWhatsAppWidget />
      <div className="relative flex min-h-screen flex-col overflow-hidden selection:bg-mscoBlue/15">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#fdfefe_0%,#f6f9fc_42%,#edf3f9_100%)]" />
          <div className="absolute -left-44 -top-44 h-[560px] w-[560px] rounded-full bg-mscoBlue/18 blur-[130px]" />
          <div className="absolute right-[-200px] top-[-160px] h-[620px] w-[620px] rounded-full bg-mscoOrange/18 blur-[150px]" />
          <div className="absolute left-1/2 top-[58%] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-mscoGreen/12 blur-[160px]" />
          <div className="absolute inset-0 noise-bg opacity-[0.035]" />
        </div>

        <PremiumNavbar />
        <main
          key={location.pathname}
          className="flex-grow motion-safe:animate-fade-in-up"
        >
          <Routes location={location}>
            <Route path="/" element={<HomePremium />} />
            <Route path="/catalog" element={<CatalogPremium />} />
            <Route path="/products" element={<ProductsPremium />} />
            <Route path="/products/:id" element={<ProductDetailsPremium />} />
            <Route path="/about-us" element={<AboutPremium />} />
            <Route path="/contact-us" element={<ContactPremium />} />
            <Route path="/admin" element={<AdminDashboardPremium />} />
          </Routes>
        </main>
        <PremiumFooter />
      </div>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
