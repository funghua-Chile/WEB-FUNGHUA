import { useEffect, useState } from 'react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

export function Navbar({ siteContent }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  useEffect(() => {
    function handleScroll() {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(80, heroEl.offsetHeight - 180) : 320;
      setIsScrolled(window.scrollY > threshold);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const textLegibilityClass = !isScrolled
    ? 'drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]'
    : '';

  const brandLabel = content.navBrandLabel || RESTAURANT_CONFIG.brand.name;
  const subLabel =
    content.navSubLabel || `${RESTAURANT_CONFIG.brand.city} · Desde 1998`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 text-on-lacquer-deep transition-all duration-300 ${
          isScrolled
            ? 'bg-lacquer-deep/95 backdrop-blur-md border-b border-outline/30 shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            className={`flex flex-col shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold rounded-lg ${textLegibilityClass}`}
          >
            <span className="text-sm sm:text-base font-bold text-aged-gold tracking-wider">
              {brandLabel} · {RESTAURANT_CONFIG.brand.chineseTitle}
            </span>
            <span className="text-xs text-on-lacquer-deep/90">
              {subLabel}
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className={`hidden md:flex items-center gap-8 ${textLegibilityClass}`}
          >
            <a
              href="#carta"
              className="text-sm font-semibold text-on-lacquer-deep hover:text-aged-gold transition-colors duration-150"
            >
              {content.navLinkMenu || 'Carta'}
            </a>
            <a
              href="#nosotros"
              className="text-sm font-semibold text-on-lacquer-deep hover:text-aged-gold transition-colors duration-150"
            >
              {content.navLinkAbout || 'Nosotros'}
            </a>
            <a
              href="#ubicacion"
              className="text-sm font-semibold text-on-lacquer-deep hover:text-aged-gold transition-colors duration-150"
            >
              {content.navLinkLocation || 'Ubicación'}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú de navegación"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-lacquer-charcoal/85 text-on-lacquer-charcoal border border-outline/70 hover:bg-vermilion hover:text-on-vermilion transition-colors duration-150 shrink-0"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-lacquer-deep/80 md:hidden">
          <div className="w-80 max-w-full h-full bg-lacquer-deep text-on-lacquer-deep p-6 flex flex-col justify-between border-l border-outline/40">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-outline/40">
                <h2 className="font-headline text-xl font-semibold text-aged-gold">
                  {content.navMobileMenuTitle || `Menú ${brandLabel}`}
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="w-9 h-9 rounded-full bg-lacquer-charcoal text-on-lacquer-charcoal flex items-center justify-center hover:bg-vermilion"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-4">
                <a
                  href="#carta"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-semibold text-on-lacquer-deep hover:text-aged-gold py-1.5 border-b border-outline/20"
                >
                  {content.navMobileLinkMenu || 'Carta Digital'}
                </a>
                <a
                  href="#nosotros"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-semibold text-on-lacquer-deep hover:text-aged-gold py-1.5 border-b border-outline/20"
                >
                  {content.navMobileLinkAbout || 'Nosotros y Galería'}
                </a>
                <a
                  href="#ubicacion"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-semibold text-on-lacquer-deep hover:text-aged-gold py-1.5 border-b border-outline/20"
                >
                  {content.navMobileLinkLocation || 'Ubicación y Horarios'}
                </a>
              </nav>
            </div>

            <p className="text-xs text-on-lacquer-deep/70">
              {content.navMobileAddress || RESTAURANT_CONFIG.contact.address}
            </p>
          </div>
        </div>
      )}
    </>
  );
}