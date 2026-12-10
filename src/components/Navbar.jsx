import { useEffect, useState } from 'react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.01 2.667C8.647 2.667 2.667 8.63 2.667 15.973c0 2.347.614 4.64 1.78 6.662L2.56 29.333l6.875-1.802a13.3 13.3 0 0 0 6.575 1.675h.006c7.36 0 13.318-5.963 13.318-13.306 0-3.557-1.387-6.901-3.906-9.418a13.24 13.24 0 0 0-9.474-3.817Zm7.826 18.887c-.327.92-1.923 1.763-2.646 1.869-.678.1-1.536.142-2.478-.156-.57-.181-1.304-.423-2.245-.827-3.95-1.703-6.53-5.676-6.727-5.94-.197-.263-1.608-2.137-1.608-4.077 0-1.94 1.018-2.893 1.38-3.288.36-.394.788-.493 1.05-.493.263 0 .526.002.756.013.242.012.567-.092.887.676.328.788 1.116 2.714 1.214 2.911.098.197.164.427.033.689-.13.263-.197.427-.394.657-.197.23-.414.514-.591.69-.197.197-.402.411-.173.805.23.394 1.022 1.682 2.193 2.723 1.506 1.34 2.775 1.756 3.169 1.953.394.197.624.164.854-.099.23-.262.985-1.148 1.248-1.542.262-.394.525-.328.887-.197.361.131 2.297 1.082 2.691 1.279.394.197.657.295.755.46.098.164.098.952-.23 1.872Z" />
    </svg>
  );
}

function DirectionsIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

export function Navbar({ siteContent, currentPath = '/', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isGalleryPage = currentPath === '/galeria';

  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  useEffect(() => {
    if (isGalleryPage) {
      setIsScrolled(true);
      return;
    }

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
  }, [isGalleryPage]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  function handleNavClick(event, target) {
    if (!onNavigate) return;
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  }

  const textLegibilityClass = !isScrolled
    ? 'drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]'
    : '';

  const brandLabel = content.navBrandLabel || RESTAURANT_CONFIG.brand.name;
  const subLabel =
    content.navSubLabel || `${RESTAURANT_CONFIG.brand.city} · Desde 1998`;

  const whatsappMessage =
    content.aboutWhatsappMessage ||
    'Hola Restaurant Fung Hua, quisiera consultar por la carta, menús familiares o disponibilidad.';

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${RESTAURANT_CONFIG.contact.address}, ${RESTAURANT_CONFIG.brand.city}`
  )}`;

  const desktopLinks = [
    {
      href: '/#carta',
      label: content.navLinkMenu || 'Carta',
      isActive: false,
    },
    {
      href: '/#nosotros',
      label: content.navLinkAbout || 'Nosotros',
      isActive: false,
    },
    {
      href: '/galeria',
      label: content.navLinkGallery || 'Galería',
      isActive: isGalleryPage,
    },
    {
      href: '/#ubicacion',
      label: content.navLinkLocation || 'Ubicación',
      isActive: false,
    },
  ];

  const mobileLinks = [
    {
      href: '/#carta',
      title: content.navMobileLinkMenu || 'Explorar la Carta',
      subtitle:
        content.mobileNavCartaSubtitle ||
        'Súper ofertas, platos al wok y banquetes',
      highlightArrow: true,
    },
    {
      href: '/#nosotros',
      title: content.navMobileLinkAbout || 'Nuestra Historia',
      subtitle:
        content.mobileNavNosotrosSubtitle ||
        'Cocina cantonesa y china-chilena tradicional',
      highlightArrow: false,
    },
    {
      href: '/galeria',
      title: content.navMobileLinkGallery || 'Galería Fotográfica',
      subtitle:
        content.mobileNavGaleriaSubtitle ||
        'Salón principal, cocina al wok y especialidades',
      highlightArrow: isGalleryPage,
    },
    {
      href: '/#ubicacion',
      title: content.navMobileLinkLocation || 'Ubicación y Horarios',
      subtitle:
        content.mobileNavUbicacionSubtitle ||
        'Salón en centro de Antofagasta y retiros',
      highlightArrow: false,
    },
  ];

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
            href="/#hero"
            onClick={(e) => handleNavClick(e, '/#hero')}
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
            {desktopLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={item.isActive ? 'page' : undefined}
                className={`text-sm font-semibold transition-colors duration-150 ${
                  item.isActive
                    ? 'text-aged-gold border-b border-aged-gold pb-0.5'
                    : 'text-on-lacquer-deep hover:text-aged-gold'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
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
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-lacquer-deep/80 backdrop-blur-xs"
          />

          <aside
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={content.navMobileMenuTitle || `Menú ${brandLabel}`}
            className="relative ml-auto flex h-full w-[calc(100%-44px)] max-w-sm flex-col justify-between overflow-y-auto border-l border-aged-gold/20 bg-lacquer-deep text-on-lacquer-deep shadow-2xl shadow-black/80"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aged-gold/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-12 bottom-24 h-48 w-48 rounded-full bg-vermilion/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col">
              <div className="flex items-center justify-between border-b border-aged-gold/15 px-6 py-5">
                <div className="min-w-0">
                  <div className="font-headline text-lg font-semibold leading-none tracking-tight text-on-lacquer-deep truncate">
                    {brandLabel} · {RESTAURANT_CONFIG.brand.chineseTitle}
                  </div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-widest text-aged-gold">
                    {RESTAURANT_CONFIG.brand.city}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-aged-gold/25 bg-lacquer-charcoal text-on-lacquer-deep transition-colors hover:border-aged-gold/60 hover:bg-vermilion hover:text-on-vermilion"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <nav aria-label="Navegación móvil" className="px-6 py-6">
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-on-lacquer-deep/60">
                  Menú de navegación
                </div>

                <ul className="divide-y divide-aged-gold/10">
                  {mobileLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="group flex min-h-[68px] items-center justify-between gap-4 py-3.5 transition-colors"
                      >
                        <div className="space-y-0.5">
                          <span className="block font-headline text-[26px] font-semibold leading-tight text-on-lacquer-deep transition-colors group-hover:text-aged-gold">
                            {link.title}
                          </span>
                          <p className="text-xs text-on-lacquer-deep/65">
                            {link.subtitle}
                          </p>
                        </div>
                        <span
                          className={`material-symbols-outlined text-[20px] shrink-0 transition-all duration-200 group-hover:translate-x-1 ${
                            link.highlightArrow
                              ? 'text-aged-gold'
                              : 'text-on-lacquer-deep/55 group-hover:text-aged-gold'
                          }`}
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="px-6 pb-5">
                <div className="space-y-3 rounded-2xl border border-aged-gold/15 bg-lacquer-charcoal p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined mt-0.5 text-[18px] text-aged-gold shrink-0"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold uppercase tracking-widest text-aged-gold">
                        {content.locationHoursLabel || 'Horario de atención'}
                      </div>
                      <ul className="space-y-0.5 text-xs leading-relaxed text-on-lacquer-charcoal/85 tabular-nums">
                        {RESTAURANT_CONFIG.schedule.map((item) => (
                          <li key={item.id}>
                            <span className="font-medium text-on-lacquer-charcoal">
                              {item.days}:
                            </span>{' '}
                            {item.hours}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="h-px bg-aged-gold/10" />

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined mt-0.5 text-[18px] text-aged-gold shrink-0"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold uppercase tracking-widest text-aged-gold">
                        {content.locationAddressLabel || 'Dirección'}
                      </div>
                      <p className="text-xs leading-relaxed text-on-lacquer-charcoal/85">
                        {content.navMobileAddress || RESTAURANT_CONFIG.contact.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative space-y-3 border-t border-aged-gold/15 bg-lacquer-charcoal/70 px-6 py-5">
              <div className="grid grid-cols-1 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[#1FA855] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/30 transition-colors hover:bg-[#19934A]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{content.locationWhatsappCta || 'Escribir por WhatsApp'}</span>
                </a>

                <a
                  href={mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-aged-gold/30 bg-lacquer-deep px-4 py-2 text-sm font-medium text-on-lacquer-deep transition-colors hover:border-aged-gold/60"
                >
                  <DirectionsIcon className="w-4 h-4 text-aged-gold shrink-0" />
                  <span>{content.heroMapsCta || 'Cómo llegar'}</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-1 text-[11px] text-on-lacquer-deep/65 tabular-nums">
                <a
                  href={RESTAURANT_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-aged-gold transition-colors"
                >
                  {RESTAURANT_CONFIG.contact.instagramHandle}
                </a>
                <a
                  href={`tel:${RESTAURANT_CONFIG.contact.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-aged-gold transition-colors"
                >
                  {RESTAURANT_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}