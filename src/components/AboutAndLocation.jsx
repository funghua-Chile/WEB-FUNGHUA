import { useState } from 'react';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const GALLERY_PHOTOS = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDXDa5fLGGFZapdoJ-31pAHiSGnqEtLhVWLP0Ki9yGYAUVOyV5b7BckwAvUtSmAqz6eZZK728FLTq7Z8mSOO2Vx6MsVE9Ybdb4_lREknVjEr_s9ItGwWoX2mA6hnhaDugCKHm1PvvIXpy-pPBKMtrbOsEUPm0me3JzBR_-A8nDETiYqAFgnGUG2d3U2jWnRdls7qjovSyZJKm6WF346Hr83CPD_fbEUD3eLRVCUP06WA5xz1bOfCvyLqhGl47-m8PE',
    alt: 'Salón principal y fachada de Restaurant Fung Hua',
    title: 'Salón Principal',
    subtitle: "O'Higgins 1308",
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDR8YFYNWUZjwy_uwglGhEXm9ZqVDYRfIbw9r4XC_pBUPkN4DHROiMvlV7NPWcFdU2-Xy_oTS8YWgw7jELly8nXE-OhcZBuht8oHT4tQx7zYprc1uVdSBmk49Z-UADNbApmF711fSQozfSz99ObTRCqvSe5QFEIDtcP9VcO9S9ydy2VPZMXbeTJQjEdXKmt04hjcTZIiFBbv_kcKaLx654DGOYBKl6YEzzA3tLJRRWvOOUuG17yqhvu5Q',
    alt: 'Plancha caliente Te Pan Sau servida al wok',
    title: 'Platos al Wok',
    subtitle: 'Te Pan Sau',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDrcTDMJdpJbfWIgiU1jl919OXZBSuCZRRJToS9XjlaEDKjq_crqLqRoJ1nHVVYKx0MiAgnFqiaxc_ozCLWueKwKn8iy2juq75YuvUOfB8QoqFZPcZ2w23jFbIoPz__P1JDYfBcPc6VVE0phh4eyNT3W2gqOUmyNyaTYQFp9i9xctyoimdl7GBLqWnqaqy5_R0nmoQQkSHL8xz7Fv0XrkhbDTZKtYfievApOeZqKL3AQjKUu2-lB-wUz0skTUE8',
    alt: 'Nidos crujientes de mariscos de la casa',
    title: 'Nidos de la Casa',
    subtitle: 'Especialidad',
  },
];

export function AboutAndLocation({ siteContent, onSelectOffers }) {
  const [mapZoom, setMapZoom] = useState(1);

  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hola Restaurant Fung Hua, quisiera consultar por la carta, menús familiares o disponibilidad.'
  )}`;

  return (
    <>
      {/* 4. SECCIÓN "NOSOTROS" Y GALERÍA */}
      <section
        id="nosotros"
        className="scroll-mt-14 pt-10 pb-12 sm:pt-12 sm:pb-14 lg:py-14 bg-lacquer-charcoal text-on-lacquer-charcoal border-y border-aged-gold/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-7 sm:gap-8 lg:gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <span className="text-xs font-semibold text-aged-gold uppercase tracking-widest">
                  Nuestra Historia · {RESTAURANT_CONFIG.brand.chineseTitle}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl lg:text-[38px] lg:leading-[44px] font-bold text-on-lacquer-charcoal text-balance">
                  {content.aboutTitle ||
                    'Más de dos décadas de hospitalidad y cocina cantonesa en Antofagasta'}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-on-lacquer-charcoal/85 text-pretty">
                  {content.aboutDescription || content.aboutText}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-1">
                <div className="p-3.5 sm:p-4 rounded-lg bg-lacquer-deep border border-outline/40">
                  <p className="font-headline text-2xl sm:text-3xl font-semibold text-aged-gold tabular-nums">
                    24
                  </p>
                  <p className="text-xs text-on-lacquer-deep/80">Secciones de carta</p>
                </div>
                <div className="p-3.5 sm:p-4 rounded-lg bg-lacquer-deep border border-outline/40">
                  <p className="font-headline text-2xl sm:text-3xl font-semibold text-aged-gold tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-on-lacquer-deep/80">Wok al instante</p>
                </div>
                <div className="col-span-2 sm:col-span-1 p-3.5 sm:p-4 rounded-lg bg-lacquer-deep border border-outline/40">
                  <p className="font-headline text-2xl sm:text-3xl font-semibold text-aged-gold tabular-nums">
                    2–10
                  </p>
                  <p className="text-xs text-on-lacquer-deep/80">Menús familiares</p>
                </div>
              </div>
            </div>

            {/* Bloque Promocional Destacado editable */}
            <div className="lg:col-span-5 flex">
              <article className="flex flex-col w-full h-full justify-between bg-lacquer-deep text-on-lacquer-deep border border-aged-gold/50 rounded-xl p-5 sm:p-6 gap-4">
                <header className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-aged-gold uppercase tracking-wider">
                    {content.promoBannerBadge || 'Promoción Destacada'}
                  </span>
                  <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-lacquer-deep leading-snug">
                    {content.promoBannerTitle || 'Menús Súper Oferta para Compartir'}
                  </h3>
                </header>

                <div>
                  <p className="text-sm leading-relaxed text-on-lacquer-deep/85">
                    {content.promoBannerText}
                  </p>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-outline/40">
                  <span className="text-base sm:text-lg font-bold text-aged-gold tabular-nums">
                    Desde $31.900 CLP
                  </span>
                  <a
                    href="#carta"
                    onClick={onSelectOffers}
                    className="px-4 py-2 rounded-lg bg-vermilion text-on-vermilion hover:bg-primary-container hover:text-on-primary-container transition-colors text-xs font-semibold"
                  >
                    Ver ofertas
                  </a>
                </footer>
              </article>
            </div>
          </div>

          {/* Galería Responsive 4:3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <figure
                key={photo.title}
                className={`group flex flex-col bg-lacquer-deep rounded-xl overflow-hidden border border-outline/40 ${
                  idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3 sm:p-4 flex items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-semibold text-on-lacquer-deep">
                    {photo.title}
                  </span>
                  <span className="text-xs text-aged-gold shrink-0">{photo.subtitle}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN "UBICACIÓN Y HORARIOS" */}
      <section
        id="ubicacion"
        className="scroll-mt-14 pt-10 pb-12 sm:pt-12 sm:pb-14 lg:py-14 bg-surface text-on-surface"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Columna de Información */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 sm:gap-6 bg-surface-container-low border border-outline-variant rounded-xl p-5 sm:p-6">
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <span className="text-xs font-semibold text-vermilion uppercase tracking-widest">
                  Visítanos
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl lg:text-[38px] lg:leading-[44px] font-bold text-on-surface">
                  Ubicación y Horarios
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant">
                  Te esperamos en el centro de Antofagasta para almuerzos ejecutivos, cenas familiares y retiros en local.
                </p>
              </div>

              <div className="flex flex-col gap-3.5 sm:gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-vermilion shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-on-surface">
                      Dirección
                    </p>
                    <p className="text-xs sm:text-sm text-on-surface-variant">
                      {RESTAURANT_CONFIG.contact.address} ({RESTAURANT_CONFIG.contact.cornerReference}).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-vermilion shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-on-surface">
                      Horarios de Atención
                    </p>
                    {RESTAURANT_CONFIG.schedule.map((slot) => (
                      <p
                        key={slot.id}
                        className="text-xs sm:text-sm text-on-surface-variant tabular-nums"
                      >
                        {slot.days}: {slot.hours}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-vermilion shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-on-surface">
                      Teléfonos y Reservas
                    </p>
                    <p className="text-xs sm:text-sm text-on-surface-variant tabular-nums">
                      {RESTAURANT_CONFIG.contact.phoneDisplay} /{' '}
                      {RESTAURANT_CONFIG.contact.landlineDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-vermilion shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    photo_camera
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-on-surface">
                      Instagram
                    </p>
                    <a
                      href={RESTAURANT_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-vermilion hover:underline"
                    >
                      {RESTAURANT_CONFIG.contact.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-outline-variant">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-jade text-on-jade hover:opacity-90 transition-opacity text-xs font-semibold"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    chat
                  </span>
                  <span>Escribir por WhatsApp</span>
                </a>
                <a
                  href={RESTAURANT_CONFIG.contact.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-outline text-on-surface hover:bg-surface-container transition-colors text-xs font-semibold"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    directions
                  </span>
                  <span>Abrir en Google Maps</span>
                </a>
              </div>
            </div>

            {/* Widget de Mapa Interactivo con Zoom */}
            <div className="lg:col-span-7 flex flex-col bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden min-h-[300px] sm:min-h-[340px] lg:min-h-[360px]">
              <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-lacquer-deep text-on-lacquer-deep flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="material-symbols-outlined text-aged-gold text-base shrink-0"
                    aria-hidden="true"
                  >
                    map
                  </span>
                  <span className="text-xs sm:text-sm font-semibold truncate">
                    Mapa Interactivo · Antofagasta Centro
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setMapZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))
                    }
                    aria-label="Acercar mapa"
                    className="w-8 h-8 rounded-lg bg-lacquer-charcoal text-on-lacquer-charcoal hover:bg-vermilion flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setMapZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))
                    }
                    aria-label="Alejar mapa"
                    className="w-8 h-8 rounded-lg bg-lacquer-charcoal text-on-lacquer-charcoal hover:bg-vermilion flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      remove
                    </span>
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-surface-container overflow-hidden flex items-center justify-center p-3 sm:p-5 lg:p-6">
                <div
                  style={{ transform: `scale(${mapZoom})` }}
                  className="w-full h-full flex items-center justify-center transition-transform duration-300"
                >
                  <svg
                    viewBox="0 0 640 360"
                    className="w-full h-full max-h-[260px] sm:max-h-[300px] lg:max-h-[320px]"
                    role="img"
                    aria-label="Plano de ubicación Av. Bernardo O'Higgins 1308 esquina Avelino Contardo 901"
                  >
                    <rect x="0" y="0" width="640" height="360" fill="#EFE8D8" rx="8" />
                    <rect x="40" y="30" width="170" height="110" fill="#E6DEC9" rx="4" />
                    <rect x="240" y="30" width="170" height="110" fill="#E6DEC9" rx="4" />
                    <rect x="440" y="30" width="160" height="110" fill="#E6DEC9" rx="4" />
                    <rect x="40" y="180" width="170" height="140" fill="#E6DEC9" rx="4" />
                    <rect x="240" y="180" width="170" height="140" fill="#E6DEC9" rx="4" />
                    <rect x="440" y="180" width="160" height="140" fill="#E6DEC9" rx="4" />

                    <rect x="0" y="150" width="640" height="22" fill="#D8C2BE" />
                    <rect x="216" y="0" width="20" height="360" fill="#D8C2BE" />
                    <rect x="416" y="0" width="18" height="360" fill="#D8C2BE" />

                    <text
                      x="54"
                      y="165"
                      fill="#534341"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                    >
                      Av. Bernardo O'Higgins
                    </text>
                    <text
                      x="230"
                      y="295"
                      fill="#534341"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                      transform="rotate(-90 230 295)"
                    >
                      Avelino Contardo
                    </text>

                    <g transform="translate(226, 161)">
                      <circle cx="0" cy="0" r="24" fill="#9E1B1E" opacity="0.18" />
                      <circle
                        cx="0"
                        cy="0"
                        r="14"
                        fill="#9E1B1E"
                        stroke="#D4A038"
                        strokeWidth="3"
                      />
                      <circle cx="0" cy="0" r="4" fill="#F7F2E8" />
                    </g>

                    <rect x="252" y="118" width="224" height="48" rx="6" fill="#161110" />
                    <text
                      x="264"
                      y="139"
                      fill="#D4A038"
                      fontFamily="Cormorant Garamond, serif"
                      fontSize="15"
                      fontWeight="700"
                    >
                      Restaurant Fung Hua (丰华酒楼)
                    </text>
                    <text
                      x="264"
                      y="156"
                      fill="#F7F2E8"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="11"
                    >
                      O'Higgins 1308 · Esq. Avelino Contardo
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}