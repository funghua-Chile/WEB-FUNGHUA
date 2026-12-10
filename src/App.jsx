import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuCatalog } from './components/MenuCatalog';
import { Navbar } from './components/Navbar';
import { WhatsappFloatButton } from './components/WhatsappFloatButton';
import { RESTAURANT_CONFIG } from './config/restaurant.config';
import { AdminPage } from './pages/AdminPage';
import { menuRepository } from './services/menuRepository';

function getCleanPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

function isAdminPath() {
  return getCleanPath() === '/admin';
}

function isGalleryPath() {
  return getCleanPath() === '/galeria';
}

export default function App() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [siteContent, setSiteContent] = useState(RESTAURANT_CONFIG.defaultSiteContent);
  const [selectedCategoryId, setSelectedCategoryId] = useState('todas');
  const [loading, setLoading] = useState(true);
  const [currentPath, setCurrentPath] = useState(getCleanPath);
  const [showWhatsappFloat, setShowWhatsappFloat] = useState(false);

  const isAdminRoute = isAdminPath();
  const isGalleryRoute = isGalleryPath();

  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(getCleanPath());
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function handleNavigate(target) {
    if (typeof window === 'undefined' || !target) return;

    if (target.startsWith('/#')) {
      const hash = target.slice(1);
      if (getCleanPath() !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        requestAnimationFrame(() => {
          const el = document.querySelector(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const normalizedTarget = target.replace(/\/+$/, '') || '/';
    if (getCleanPath() !== normalizedTarget) {
      window.history.pushState({}, '', normalizedTarget);
      setCurrentPath(normalizedTarget);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [cats, menu, contentData] = await Promise.all([
          menuRepository.getCategories(),
          menuRepository.getMenuItems(),
          menuRepository.getSiteContent(),
        ]);

        if (!active) return;
        setCategories(cats);
        setItems(menu);
        setSiteContent(contentData);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loading || isAdminRoute) return;

    if (isGalleryRoute) {
      setShowWhatsappFloat(true);
      return;
    }

    function handleScroll() {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(120, heroEl.offsetHeight - 80) : 520;
      setShowWhatsappFloat(window.scrollY > threshold);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [loading, isAdminRoute, isGalleryRoute]);

  async function handleSaveItem(dish) {
    await menuRepository.saveMenuItem(dish);
    const updatedMenu = await menuRepository.getMenuItems();
    setItems(updatedMenu);
  }

  async function handleDeleteItem(dishId) {
    await menuRepository.deleteMenuItem(dishId);
    const updatedMenu = await menuRepository.getMenuItems();
    setItems(updatedMenu);
  }

  async function handleSaveSiteContent(updatedContent) {
    const saved = await menuRepository.saveSiteContent(updatedContent);
    setSiteContent(saved);
  }

  function handleExitAdmin() {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectOffersCategory() {
    const offersCat = categories.find(
      (c) =>
        String(c.id).toLowerCase().includes('oferta') ||
        String(c.name).toLowerCase().includes('oferta')
    );
    setSelectedCategoryId(offersCat ? offersCat.id : 'todas');
  }

  const whatsappFloatMessage =
    content.whatsappFloatMessage ||
    'Hola Restaurant Fung Hua, quisiera consultar por la carta, menús familiares o disponibilidad.';

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    whatsappFloatMessage
  )}`;

  const whatsappFloatLabel = content.whatsappFloatLabel || 'WhatsApp';
  const loadingBrandTitle =
    content.loadingBrandTitle ||
    `${RESTAURANT_CONFIG.brand.fullName} · ${RESTAURANT_CONFIG.brand.chineseTitle}`;
  const loadingMessage =
    content.loadingMessage || 'Cargando carta tradicional...';

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-lacquer-deep text-on-lacquer-deep font-body text-sm">
        <div className="flex flex-col items-center gap-3">
          <span className="font-headline text-2xl font-bold text-aged-gold">
            {loadingBrandTitle}
          </span>
          <span className="text-on-lacquer-deep/80">{loadingMessage}</span>
        </div>
      </div>
    );
  }

  if (isAdminRoute) {
    return (
      <AdminPage
        onBackToSite={handleExitAdmin}
        categories={categories}
        items={items}
        siteContent={siteContent}
        onSaveItem={handleSaveItem}
        onDeleteItem={handleDeleteItem}
        onSaveSiteContent={handleSaveSiteContent}
        onUploadImage={menuRepository.uploadDishImage}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-surface text-on-surface font-body">
      <Navbar
        siteContent={siteContent}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      {isGalleryRoute ? (
        <main className="flex-1 pt-20 bg-lacquer-deep text-on-lacquer-deep">
          <GalleryPage siteContent={siteContent} onNavigate={handleNavigate} />
        </main>
      ) : (
        <main className="flex-1">
          <HeroSection siteContent={siteContent} />

          {/* CAPA 3: Sube encima de la segunda imagen del Hero (z-30 > z-20) */}
          <div className="relative z-30 bg-surface">
            <MenuCatalog
              categories={categories}
              items={items}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              siteContent={siteContent}
            />
          </div>

          {/* CAPA 4 & 5: Nosotros y Ubicación */}
          <AboutSection
            siteContent={siteContent}
            onSelectOffers={handleSelectOffersCategory}
          />
          <LocationSection siteContent={siteContent} />
        </main>
      )}

      <Footer siteContent={siteContent} />

      {showWhatsappFloat && (
        <WhatsappFloatButton
          href={whatsappUrl}
          label={whatsappFloatLabel}
        />
      )}
    </div>
  );
}