import { useState } from 'react';
import { PreferencesProvider } from './context/PreferencesContext';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PromoBanner } from './components/PromoBanner';
import { CatalogSection } from './components/CatalogSection';
import { AboutSection } from './components/AboutSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ActiveOrderWidget } from './components/ActiveOrderWidget';
import { CatalogCategory } from './types/catalog';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory | 'Все'>('Все');

  return (
    <PreferencesProvider>
      <OrderProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col bg-[#FAF7F5] dark:bg-[#120C0D] text-[#1C1415] dark:text-[#F8F3F1] transition-colors">
            <Navbar />
            <main className="flex-1">
              <Hero />
              <PromoBanner
                onSelectCombos={() => setActiveCategory('Комбо и акции')}
                onSelectRoses={() => setActiveCategory('Розы и монобукеты')}
              />
              <CatalogSection
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
              <AboutSection />
              <ContactsSection />
            </main>
            <Footer />
            <CartDrawer />
            <ActiveOrderWidget />
          </div>
        </CartProvider>
      </OrderProvider>
    </PreferencesProvider>
  );
}

export default App;
