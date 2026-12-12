import { useEffect, useRef, useState } from 'react';
import salonPrincipalImg from '../assets/salonPrincipal.webp';
import wokImg from '../assets/wok.webp';
import nidosImg from '../assets/nidos.webp';
import logoFungHuaImg from '../assets/logofunghua.png';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const GALLERY_PHOTOS = [
  {
    src: salonPrincipalImg,
    badge: 'Salón',
    titleKey: 'galleryPhoto1Title',
    subtitleKey: 'galleryPhoto1Subtitle',
    defaultTitle: 'Salón Principal',
    defaultSubtitle: 'Ambiente familiar y cálido en Antofagasta',
  },
  {
    src: wokImg,
    badge: 'Wok en vivo',
    titleKey: 'galleryPhoto2Title',
    subtitleKey: 'galleryPhoto2Subtitle',
    defaultTitle: 'Platos al Wok',
    defaultSubtitle: 'Cocción a fuego vivo con ingredientes frescos',
  },
  {
    src: nidosImg,
    badge: 'Especialidad',
    titleKey: 'galleryPhoto3Title',
    subtitleKey: 'galleryPhoto3Subtitle',
    defaultTitle: 'Nidos de la Casa',
    defaultSubtitle: 'Porciones generosas para compartir en mesa',
  },
];

const SMOOTH_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function AboutRevealBlock({ children, className = '', delayMs = 0, yOffset = 18 }) {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '1100ms',
        transitionTimingFunction: SMOOTH_EASING,
        transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
        transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${yOffset}px, 0)`,
      }}
      className={`motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function AboutGalleryCard({ photo, photoTitle, photoSubtitle, delayMs }) {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <article
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform, border-color',
        transitionDuration: '1100ms',
        transitionTimingFunction: SMOOTH_EASING,
        transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
      }}
      className={`group flex flex-col overflow-hidden rounded-xl border border-aged-gold/15 bg-lacquer-charcoal hover:border-aged-gold/40 motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-lacquer-deep">
        <img
          src={photo.src}
          alt={`${photoTitle} — ${photoSubtitle}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-lacquer-charcoal via-lacquer-deep/10 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full border border-aged-gold/30 bg-lacquer-deep/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-aged-gold">
          {photo.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-1 px-4 pb-3 pt-2.5">
        <div className="space-y-0.5">
          <h3 className="font-headline text-base sm:text-lg font-semibold leading-snug text-on-lacquer-charcoal">
            {photoTitle}
          </h3>
          <p className="text-[11px] sm:text-xs leading-relaxed text-on-lacquer-charcoal/80 text-pretty">
            {photoSubtitle}
          </p>
        </div>
        <div className="pt-1">
          <div className="h-px w-8 bg-aged-gold/35 transition-all duration-500 group-hover:w-14 group-hover:bg-aged-gold/70" />
        </div>
      </div>
    </article>
  );
}

export function AboutSection({ siteContent, onSelectOffers }) {
  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  const whatsappMessage =
    content.aboutWhatsappMessage ||
    'Hola Restaurant Fung Hua, quisiera consultar por los menús familiares y promociones.';

  const whatsappPromoUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const aboutEyebrowText = content.aboutEyebrow || 'Nuestra Historia';
  const aboutTitleText =
    content.aboutTitle || 'Nuestra Casa y Tradición';
  const aboutDescriptionText = content.aboutDescription || '';

  const promoBadgeText =
    content.promoBannerBadge || RESTAURANT_CONFIG.defaultSiteContent.promoBannerBadge;
  const promoTitleText =
    content.promoBannerTitle || RESTAURANT_CONFIG.defaultSiteContent.promoBannerTitle;
  const promoBodyText =
    content.promoBannerText || RESTAURANT_CONFIG.defaultSiteContent.promoBannerText;
  const promoOffersCtaText = content.promoOffersCta || 'Ver Súper Ofertas';
  const promoWhatsappCtaText = content.promoWhatsappCta || 'Consultar por WhatsApp';

  return (
    <section
      id="nosotros"
      className="relative overflow-hidden scroll-mt-20 lg:min-h-[calc(100svh-5rem)] lg:flex lg:items-center bg-lacquer-deep text-on-lacquer-deep px-4 py-8 sm:px-6 sm:py-9 lg:px-8 lg:py-6 xl:px-10 xl:py-7"
    >
      <style>{`
        @keyframes funghuaLogoGentleZoom {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.035);
          }
        }
        .animate-funghua-logo-zoom {
          animation: funghuaLogoGentleZoom 5s ease-in-out infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-funghua-logo-zoom {
            animation: none;
          }
        }
      `}</style>

      <div
        className="pointer-events-none absolute -left-32 -top-32 h-64 w-64 lg:h-80 lg:w-80 rounded-full bg-aged-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-56 w-56 lg:h-72 lg:w-72 rounded-full bg-vermilion/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl space-y-4 sm:space-y-5 lg:space-y-4">
        <AboutRevealBlock delayMs={0}>
          <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-7">
            <div className="space-y-2 lg:col-span-7">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 items-center rounded border border-vermilion/50 bg-vermilion/20 px-2 text-[10px] sm:text-[11px] font-semibold tracking-widest text-aged-gold">
                  {RESTAURANT_CONFIG.brand.chineseTitle}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-aged-gold">
                  {aboutEyebrowText}
                </span>
                <span
                  className="h-px max-w-[44px] sm:max-w-[72px] flex-1 bg-gradient-to-r from-aged-gold/50 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-headline text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-semibold leading-[1.1] tracking-tight text-on-lacquer-deep text-balance">
                {aboutTitleText}
              </h2>

              <p className="max-w-xl text-xs sm:text-[13px] xl:text-sm leading-relaxed text-on-lacquer-deep/85 text-pretty">
                {aboutDescriptionText}
              </p>
            </div>

            <div className="hidden md:flex lg:col-span-5 items-center justify-center">
              <img
                src={logoFungHuaImg}
                alt={`Logo ${RESTAURANT_CONFIG.brand.fullName}`}
                className="animate-funghua-logo-zoom max-h-32 sm:max-h-40 lg:max-h-44 xl:max-h-48 w-auto max-w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </AboutRevealBlock>

        {content.promoBannerActive !== false && (
          <AboutRevealBlock delayMs={140}>
            <div className="flex flex-col gap-2.5 rounded-xl border border-aged-gold/30 bg-lacquer-charcoal px-4 py-3 shadow-md lg:flex-row lg:items-center lg:justify-between lg:gap-5">
              <div className="max-w-3xl space-y-0.5">
                <span className="inline-flex items-center gap-1 self-start rounded-full bg-vermilion px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-on-vermilion">
                  <span className="material-symbols-outlined text-[11px] text-aged-gold" aria-hidden="true">
                    local_fire_department
                  </span>
                  <span>{promoBadgeText}</span>
                </span>
                <h3 className="font-headline text-base sm:text-lg font-semibold text-on-lacquer-charcoal">
                  {promoTitleText}
                </h3>
                <p className="text-[11px] sm:text-xs leading-relaxed text-on-lacquer-charcoal/80">
                  {promoBodyText}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <a
                  href="#carta"
                  onClick={() => onSelectOffers?.()}
                  className="inline-flex items-center gap-1 rounded-lg bg-aged-gold px-3 py-1.5 text-xs font-semibold text-on-aged-gold hover:bg-aged-gold-soft transition-colors"
                >
                  <span>{promoOffersCtaText}</span>
                  <span className="material-symbols-outlined text-xs" aria-hidden="true">
                    arrow_upward
                  </span>
                </a>
                <a
                  href={whatsappPromoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-aged-gold/60 px-3 py-1.5 text-xs font-semibold text-aged-gold hover:bg-aged-gold hover:text-on-aged-gold transition-colors"
                >
                  <span>{promoWhatsappCtaText}</span>
                </a>
              </div>
            </div>
          </AboutRevealBlock>
        )}

        <div className="grid grid-cols-1 items-stretch gap-3.5 sm:gap-4 md:grid-cols-3 lg:gap-4 xl:gap-5">
          {GALLERY_PHOTOS.map((photo, index) => {
            const photoTitle = content[photo.titleKey] || photo.defaultTitle;
            const photoSubtitle = content[photo.subtitleKey] || photo.defaultSubtitle;

            return (
              <AboutGalleryCard
                key={photo.titleKey}
                photo={photo}
                photoTitle={photoTitle}
                photoSubtitle={photoSubtitle}
                delayMs={index * 140}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}