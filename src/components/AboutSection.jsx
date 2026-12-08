import salonPrincipalImg from '../assets/salonPrincipal.webp';
import wokImg from '../assets/wok.webp';
import nidosImg from '../assets/nidos.webp';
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

  const statsList = [
    { id: 'stat-1', value: stat1Value, label: stat1Label },
    { id: 'stat-2', value: stat2Value, label: stat2Label },
    { id: 'stat-3', value: stat3Value, label: stat3Label },
  ];

  return (
    <section
      id="nosotros"
      className="relative overflow-hidden scroll-mt-20 lg:min-h-[calc(100svh-5rem)] lg:flex lg:items-center bg-lacquer-deep text-on-lacquer-deep px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-8 xl:px-12 xl:py-10"
    >
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 lg:h-96 lg:w-96 rounded-full bg-aged-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-64 w-64 lg:h-80 lg:w-80 rounded-full bg-vermilion/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl space-y-5 sm:space-y-6 lg:space-y-5 xl:space-y-6">
        {/* Encabezado editorial + Ledger de métricas */}
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          <div className="space-y-2.5 sm:space-y-3 lg:col-span-7">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="inline-flex h-5 sm:h-6 items-center rounded border border-vermilion/50 bg-vermilion/20 px-2 text-[11px] sm:text-xs font-semibold tracking-widest text-aged-gold">
                {RESTAURANT_CONFIG.brand.chineseTitle}
              </span>
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-aged-gold">
                {aboutEyebrowText}
              </span>
              <span
                className="h-px max-w-[48px] sm:max-w-[80px] flex-1 bg-gradient-to-r from-aged-gold/50 to-transparent"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-headline text-3xl sm:text-4xl lg:text-[40px] xl:text-[46px] font-semibold leading-[1.08] tracking-tight text-on-lacquer-deep text-balance">
              {aboutTitleText}
            </h2>

            <p className="max-w-2xl text-xs sm:text-sm xl:text-[15px] leading-relaxed text-on-lacquer-deep/85 text-pretty">
              {aboutDescriptionText}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-aged-gold/15 rounded-2xl border border-aged-gold/20 bg-lacquer-charcoal shadow-xl shadow-black/35">
              {statsList.map((stat) => (
                <div
                  key={stat.id}
                  className="flex items-baseline justify-between gap-3 sm:gap-4 px-4 py-2.5 sm:px-5 sm:py-3 xl:px-6 xl:py-3.5"
                >
                  <span className="font-headline text-xl sm:text-2xl xl:text-3xl font-semibold tracking-tight text-aged-gold tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-right text-xs sm:text-[13px] xl:text-sm font-medium text-on-lacquer-charcoal/85">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Promoción destacada editable */}
        {content.promoBannerActive !== false && (
          <div className="flex flex-col gap-3 rounded-2xl border border-aged-gold/30 bg-lacquer-charcoal p-4 sm:px-5 sm:py-3.5 shadow-lg lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="max-w-3xl space-y-1">
              <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-vermilion px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-on-vermilion">
                <span className="material-symbols-outlined text-xs text-aged-gold" aria-hidden="true">
                  local_fire_department
                </span>
                <span>{promoBadgeText}</span>
              </span>
              <h3 className="font-headline text-lg sm:text-xl font-semibold text-on-lacquer-charcoal">
                {promoTitleText}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-on-lacquer-charcoal/80">
                {promoBodyText}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2 sm:gap-2.5">
              <a
                href="#carta"
                onClick={() => onSelectOffers?.()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-aged-gold px-3.5 py-2 text-xs font-semibold text-on-aged-gold hover:bg-aged-gold-soft transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-aged-gold/60 px-3.5 py-2 text-xs font-semibold text-aged-gold hover:bg-aged-gold hover:text-on-aged-gold transition-colors"
              >
                <span>{promoWhatsappCtaText}</span>
              </a>
            </div>
          </div>
        )}

        {/* Galería de 3 columnas estilo editorial */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-3 lg:gap-5 xl:gap-6">
          {GALLERY_PHOTOS.map((photo) => {
            const photoTitle = content[photo.titleKey] || photo.defaultTitle;
            const photoSubtitle = content[photo.subtitleKey] || photo.defaultSubtitle;

            return (
              <article
                key={photo.titleKey}
                className="group flex flex-col overflow-hidden rounded-2xl border border-aged-gold/15 bg-lacquer-charcoal transition-colors duration-300 hover:border-aged-gold/40"
              >
                <div className="relative aspect-[16/10] lg:aspect-[16/9] w-full overflow-hidden bg-lacquer-deep">
                  <img
                    src={photo.src}
                    alt={`${photoTitle} — ${photoSubtitle}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-lacquer-charcoal via-lacquer-deep/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-3 top-3 sm:left-3.5 sm:top-3.5 rounded-full border border-aged-gold/30 bg-lacquer-deep/85 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-aged-gold">
                    {photo.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-1 px-4 pb-3.5 pt-2.5 sm:px-5 sm:pb-4 sm:pt-3">
                  <div className="space-y-0.5">
                    <h3 className="font-headline text-lg sm:text-xl font-semibold leading-snug text-on-lacquer-charcoal">
                      {photoTitle}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-on-lacquer-charcoal/80 text-pretty">
                      {photoSubtitle}
                    </p>
                  </div>
                  <div className="pt-1.5">
                    <div className="h-px w-10 bg-aged-gold/35 transition-all duration-300 group-hover:w-16 group-hover:bg-aged-gold/70" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}