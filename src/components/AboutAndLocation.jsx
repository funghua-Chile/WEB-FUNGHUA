import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const GALLERY_PHOTOS = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDXDa5fLGGFZapdoJ-31pAHiSGnqEtLhVWLP0Ki9yGYAUVOyV5b7BckwAvUtSmAqz6eZZK728FLTq7Z8mSOO2Vx6MsVE9Ybdb4_lREknVjEr_s9ItGwWoX2mA6hnhaDugCKHm1PvvIXpy-pPBKMtrbOsEUPm0me3JzBR_-A8nDETiYqAFgnGUG2d3U2jWnRdls7qjovSyZJKm6WF346Hr83CPD_fbEUD3eLRVCUP06WA5xz1bOfCvyLqhGl47-m8PE',
    titleKey: 'galleryPhoto1Title',
    subtitleKey: 'galleryPhoto1Subtitle',
    defaultTitle: 'Salón Principal',
    defaultSubtitle: 'Ambiente familiar y cálido en Antofagasta',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDR8YFYNWUZjwy_uwglGhEXm9ZqVDYRfIbw9r4XC_pBUPkN4DHROiMvlV7NPWcFdU2-Xy_oTS8YWgw7jELly8nXE-OhcZBuht8oHT4tQx7zYprc1uVdSBmk49Z-UADNbApmF711fSQozfSz99ObTRCqvSe5QFEIDtcP9VcO9S9ydy2VPZMXbeTJQjEdXKmt04hjcTZIiFBbv_kcKaLx654DGOYBKl6YEzzA3tLJRRWvOOUuG17yqhvu5Q',
    titleKey: 'galleryPhoto2Title',
    subtitleKey: 'galleryPhoto2Subtitle',
    defaultTitle: 'Platos al Wok — Te Pan Sau',
    defaultSubtitle: 'Cocción a fuego vivo con ingredientes frescos',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDrcTDMJdpJbfWIgiU1jl919OXZBSuCZRRJToS9XjlaEDKjq_crqLqRoJ1nHVVYKx0MiAgnFqiaxc_ozCLWueKwKn8iy2juq75YuvUOfB8QoqFZPcZ2w23jFbIoPz__P1JDYfBcPc6VVE0phh4eyNT3W2gqOUmyNyaTYQFp9i9xctyoimdl7GBLqWnqaqy5_R0nmoQQkSHL8xz7Fv0XrkhbDTZKtYfievApOeZqKL3AQjKUu2-lB-wUz0skTUE8',
    titleKey: 'galleryPhoto3Title',
    subtitleKey: 'galleryPhoto3Subtitle',
    defaultTitle: 'Nidos de la Casa',
    defaultSubtitle: 'Porciones generosas para compartir en mesa',
  },
];

const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Av.+Bernardo+O%27Higgins+1308,+Antofagasta,+Chile&output=embed';

export function AboutAndLocation({ siteContent, onSelectOffers }) {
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

  const aboutEyebrowText = content.aboutEyebrow || 'Nuestra Historia';
  const aboutTitleText =
    content.aboutTitle || 'Tradición de Cocina China en Antofagasta';
  const aboutDescriptionText = content.aboutDescription || '';

  const stat1Value = content.aboutStat1Value || '24';
  const stat1Label = content.aboutStat1Label || 'Secciones de carta tradicional';
  const stat2Value = content.aboutStat2Value || '100%';
  const stat2Label = content.aboutStat2Label || 'Preparaciones al wok al instante';
  const stat3Value = content.aboutStat3Value || '2–10';
  const stat3Label = content.aboutStat3Label || 'Menús familiares y banquetes';

  const promoBadgeText =
    content.promoBannerBadge || RESTAURANT_CONFIG.defaultSiteContent.promoBannerBadge;
  const promoTitleText =
    content.promoBannerTitle || RESTAURANT_CONFIG.defaultSiteContent.promoBannerTitle;
  const promoBodyText =
    content.promoBannerText || RESTAURANT_CONFIG.defaultSiteContent.promoBannerText;
  const promoOffersCtaText = content.promoOffersCta || 'Ver Súper Ofertas';
  const promoWhatsappCtaText = content.promoWhatsappCta || 'Consultar por WhatsApp';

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
    <>
      {/* 4. SECCIÓN NOSOTROS Y GALERÍA */}
      <section
        id="nosotros"
        className="scroll-mt-14 bg-lacquer-charcoal text-on-lacquer-charcoal py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-aged-gold">
                {aboutEyebrowText} · {RESTAURANT_CONFIG.brand.chineseTitle}
              </p>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-lacquer-charcoal">
                {aboutTitleText}
              </h2>
              <p className="text-base leading-relaxed text-on-lacquer-charcoal/85">
                {aboutDescriptionText}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-lg bg-lacquer-deep/80 border border-outline/40">
                  <p className="font-headline text-2xl font-bold text-aged-gold tabular-nums">
                    {stat1Value}
                  </p>
                  <p className="text-xs text-on-lacquer-charcoal/80">
                    {stat1Label}
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-lacquer-deep/80 border border-outline/40">
                  <p className="font-headline text-2xl font-bold text-aged-gold">
                    {stat2Value}
                  </p>
                  <p className="text-xs text-on-lacquer-charcoal/80">
                    {stat2Label}
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-lacquer-deep/80 border border-outline/40">
                  <p className="font-headline text-2xl font-bold text-aged-gold">
                    {stat3Value}
                  </p>
                  <p className="text-xs text-on-lacquer-charcoal/80">
                    {stat3Label}
                  </p>
                </div>
              </div>
            </div>

            {content.promoBannerActive !== false && (
              <div className="lg:col-span-5 p-6 rounded-xl bg-lacquer-deep border border-aged-gold/40 flex flex-col justify-between gap-4 shadow-lg">
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-vermilion text-on-vermilion text-xs font-semibold uppercase tracking-wider">
                    <span className="material-symbols-outlined text-sm text-aged-gold" aria-hidden="true">
                      local_fire_department
                    </span>
                    <span>{promoBadgeText}</span>
                  </span>
                  <h3 className="font-headline text-2xl font-semibold text-on-lacquer-deep">
                    {promoTitleText}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-lacquer-deep/80">
                    {promoBodyText}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#carta"
                    onClick={() => onSelectOffers?.()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-aged-gold text-on-aged-gold hover:bg-aged-gold-soft transition-colors text-xs font-semibold"
                  >
                    <span>{promoOffersCtaText}</span>
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      arrow_upward
                    </span>
                  </a>
                  <a
                    href={whatsappPromoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-aged-gold/60 text-aged-gold hover:bg-aged-gold hover:text-on-aged-gold transition-colors text-xs font-semibold"
                  >
                    <span>{promoWhatsappCtaText}</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_PHOTOS.map((photo) => {
              const photoTitle = content[photo.titleKey] || photo.defaultTitle;
              const photoSubtitle = content[photo.subtitleKey] || photo.defaultSubtitle;

              return (
                <figure
                  key={photo.titleKey}
                  className="group rounded-xl overflow-hidden bg-lacquer-deep border border-outline/40 flex flex-col shadow-md"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-lacquer-deep">
                    <img
                      src={photo.src}
                      alt={photoTitle}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <figcaption className="p-4 flex flex-col gap-1">
                    <span className="font-headline text-lg font-semibold text-on-lacquer-deep">
                      {photoTitle}
                    </span>
                    <span className="text-xs text-on-lacquer-deep/75">
                      {photoSubtitle}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN UBICACIÓN Y HORARIOS */}
      <section
        id="ubicacion"
        className="scroll-mt-14 bg-surface-container-low text-on-surface py-14 sm:py-16 border-t border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-vermilion">
                  {locationEyebrowText}
                </p>
                <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-on-surface mt-1">
                  {locationTitleText}
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  {locationSubtitleText}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-vermilion text-xl mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{locationAddressLabel}</p>
                  <p className="text-sm text-on-surface-variant">
                    {RESTAURANT_CONFIG.contact.address} ({RESTAURANT_CONFIG.contact.cornerReference}).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-vermilion text-xl mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{locationHoursLabel}</p>
                  <ul className="mt-1 flex flex-col gap-1 text-sm text-on-surface-variant">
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
                <span
                  className="material-symbols-outlined text-vermilion text-xl mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{locationPhonesLabel}</p>
                  <p className="text-sm text-on-surface-variant tabular-nums">
                    {RESTAURANT_CONFIG.contact.phoneDisplay} /{' '}
                    {RESTAURANT_CONFIG.contact.landlineDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-vermilion text-xl mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  photo_camera
                </span>
                <div>
                  <p className="text-sm font-semibold text-on-surface">{locationInstagramLabel}</p>
                  <a
                    href={RESTAURANT_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-vermilion hover:underline"
                  >
                    {RESTAURANT_CONFIG.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant">
              <a
                href={whatsappPromoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-jade text-on-jade hover:opacity-95 transition-opacity text-xs sm:text-sm font-semibold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  chat
                </span>
                <span>{locationWhatsappCta}</span>
              </a>

              <a
                href={mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-outline text-on-surface hover:bg-surface-container-highest transition-colors text-xs sm:text-sm font-semibold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  directions
                </span>
                <span>{locationMapsCta}</span>
              </a>
            </div>
          </div>

          {/* Google Maps real integrado */}
          <div className="lg:col-span-7 min-h-[380px] sm:min-h-[440px] rounded-2xl bg-surface-container border border-outline-variant overflow-hidden shadow-sm">
            <iframe
              title={`Ubicación de ${RESTAURANT_CONFIG.brand.fullName} en Google Maps`}
              src={mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[380px] sm:min-h-[440px] border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}