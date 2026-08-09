import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { SavedProvider } from './context/SavedContext';

// Layout & Common Components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileMenu } from './components/layout/MobileMenu';
import { SearchModal } from './components/modals/SearchModal';
import { CartDrawer } from './components/modals/CartDrawer';
import { WatchLaterDrawer } from './components/modals/WatchLaterDrawer';
import { AIChat } from './components/features/AIChat';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Series } from './pages/Series';
import { SeriesDetail } from './pages/SeriesDetail';
import { Episodes } from './pages/Episodes';
import { EpisodeDetail } from './pages/EpisodeDetail';
import { Guests } from './pages/Guests';
import { GuestDetail } from './pages/GuestDetail';
import { UntoldStories } from './pages/UntoldStories';
import { Community } from './pages/Community';
import { CardGame } from './pages/CardGame';
import { CardGameDigital } from './pages/CardGameDigital';
import { CardGameRules } from './pages/CardGameRules';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Contact } from './pages/Contact';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <CartProvider>
      <SavedProvider>
        <Router>
          <ScrollToTop />
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-primary)' }}>
            {/* Navigation Header */}
            <Navbar
              onOpenSearch={() => setIsSearchOpen(true)}
              onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
            />

            {/* Main Application Page Routes */}
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/series" element={<Series />} />
                <Route path="/series/:slug" element={<SeriesDetail />} />
                <Route path="/episodes" element={<Episodes />} />
                <Route path="/episodes/:id" element={<EpisodeDetail />} />
                <Route path="/guests" element={<Guests />} />
                <Route path="/guests/:id" element={<GuestDetail />} />
                <Route path="/untold-stories" element={<UntoldStories />} />
                <Route path="/community" element={<Community />} />
                <Route path="/card-game" element={<CardGame />} />
                <Route path="/card-game/digital" element={<CardGameDigital />} />
                <Route path="/card-game/rules" element={<CardGameRules />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/shop/:id" element={<ProductDetail />} />
                <Route path="/contact" element={<Contact />} />
                {/* Fallback route */}
                <Route path="*" element={<Home />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Features & Modals */}
            <AIChat />
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
            <CartDrawer />
            <WatchLaterDrawer />
            <MobileMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          </div>
        </Router>
      </SavedProvider>
    </CartProvider>
  );
}

export default App;
