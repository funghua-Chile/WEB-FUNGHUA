import { useEffect, useRef, useState } from 'react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Av.+Bernardo+O%27Higgins+1308,+Antofagasta,+Chile&output=embed';

const SMOOTH_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function PinIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PhoneIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MessageIcon({ className = 'w-4 h-4' }) {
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
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

function NavigationIcon({ className = 'w-4 h-4' }) {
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

function LocationRevealBlock({ children, className = '', delayMs = 0, yOffset = 18 }) {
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
        threshold: 0.12,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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

export function LocationSection({ siteContent }) {
  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  const mapEmbedSrc = RESTAURANT_CONFIG.contact.mapsEmbedUrl || GOOGLE_MAPS_EMBED_URL;
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${RESTAURANT_CONFIG.contact.address}, ${RESTAURANT_CONFIG.brand.city}`
  )}`;

  const whatsappMessage =
    content.aboutWhatsappMessage ||
    'Hola Restaurant Fung Hua, quisiera consultar por los menús familiares y promociones.';

  const whatsappPromoUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const locationEyebrowText = content.locationEyebrow || 'Visítanos';
  const locationTitleText = content.locationTitle || 'Ubicación y Horarios';
  const locationSubtitleText =
    content.locationSubtitle ||
    'Te esperamos en el centro de Antofagasta para almuerzos ejecutivos, cenas familiares y retiros en local.';
  const locationAddressLabel = content.locationAddressLabel || 'Dirección';
  const locationHoursLabel = content.locationHoursLabel || 'Horarios de Atención';
  const locationPhonesLabel = content.locationPhonesLabel || 'Teléfonos y Reservas';
  const locationInstagramLabel = content.locationInstagramLabel || 'Instagram';
  const locationWhatsappCta = content.locationWhatsappCta || 'Escribir por WhatsApp';
  const locationMapsCta = content.locationMapsCta || 'Abrir en Google Maps';

  return (
    <section
      id="ubicacion"
      className="scroll-mt-20 lg:min-h-[calc(100svh-5rem)] lg:flex lg:items-center bg-surface-container-low text-on-surface px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-8 xl:px-12 xl:py-10 border-t border-outline-variant"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-7 xl:gap-8 items-stretch">
        <LocationRevealBlock
          delayMs={0}
          className="lg:col-span-5 p-5 sm:p-6 lg:p-5 xl:p-7 rounded-2xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-4 sm:gap-5"
        >
          <div className="flex flex-col gap-3.5 sm:gap-4">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-vermilion">
                {locationEyebrowText}
              </p>
              <h2 className="font-headline text-2xl sm:text-3xl xl:text-[36px] font-semibold text-on-surface mt-0.5 leading-tight">
                {locationTitleText}
              </h2>
              <p className="text-xs sm:text-[13px] xl:text-sm leading-relaxed text-on-surface-variant mt-1">
                {locationSubtitleText}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <PinIcon className="w-[18px] h-[18px] text-vermilion mt-0.5 shrink-0" />
              <div>
                <p className="text-xs sm:text-[13px] xl:text-sm font-semibold text-on-surface">
                  {locationAddressLabel}
                </p>
                <p className="text-xs sm:text-[13px] xl:text-sm text-on-surface-variant leading-snug">
                  {RESTAURANT_CONFIG.contact.address} ({RESTAURANT_CONFIG.contact.cornerReference}).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ClockIcon className="w-[18px] h-[18px] text-vermilion mt-0.5 shrink-0" />
              <div>
                <p className="text-xs sm:text-[13px] xl:text-sm font-semibold text-on-surface">
                  {locationHoursLabel}
                </p>
                <ul className="mt-0.5 flex flex-col gap-0.5 text-xs sm:text-[13px] xl:text-sm text-on-surface-variant leading-snug">
                  {RESTAURANT_CONFIG.schedule.map((item) => (
                    <li key={item.id}>
                      <span className="font-medium text-on-surface">{item.days}:</span>{' '}
                      {item.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <PhoneIcon className="w-[18px] h-[18px] text-vermilion mt-0.5 shrink-0" />
              <div>
                <p className="text-xs sm:text-[13px] xl:text-sm font-semibold text-on-surface">
                  {locationPhonesLabel}
                </p>
                <p className="text-xs sm:text-[13px] xl:text-sm text-on-surface-variant tabular-nums">
                  {RESTAURANT_CONFIG.contact.phoneDisplay} /{' '}
                  {RESTAURANT_CONFIG.contact.landlineDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <InstagramIcon className="w-[18px] h-[18px] text-vermilion mt-0.5 shrink-0" />
              <div>
                <p className="text-xs sm:text-[13px] xl:text-sm font-semibold text-on-surface">
                  {locationInstagramLabel}
                </p>
                <a
                  href={RESTAURANT_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-[13px] xl:text-sm font-medium text-vermilion hover:underline"
                >
                  {RESTAURANT_CONFIG.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-outline-variant">
            <a
              href={whatsappPromoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-jade text-on-jade hover:opacity-95 transition-opacity text-xs sm:text-[13px] font-semibold"
            >
              <MessageIcon className="w-4 h-4 shrink-0" />
              <span>{locationWhatsappCta}</span>
            </a>

            <a
              href={mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-outline text-on-surface hover:bg-surface-container-highest transition-colors text-xs sm:text-[13px] font-semibold"
            >
              <NavigationIcon className="w-4 h-4 shrink-0" />
              <span>{locationMapsCta}</span>
            </a>
          </div>
        </LocationRevealBlock>

        <LocationRevealBlock
          delayMs={180}
          className="lg:col-span-7 min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] xl:min-h-[460px] rounded-2xl bg-surface-container border border-outline-variant overflow-hidden shadow-sm"
        >
          <iframe
            title={`Ubicación de ${RESTAURANT_CONFIG.brand.fullName} en Google Maps`}
            src={mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] xl:min-h-[460px] border-0"
          />
        </LocationRevealBlock>
      </div>
    </section>
  );
}