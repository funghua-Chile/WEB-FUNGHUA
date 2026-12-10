import { useEffect, useMemo, useState } from 'react';
import salonPrincipalImg from '../assets/salonPrincipal.webp';
import wokImg from '../assets/wok.webp';
import nidosImg from '../assets/nidos.webp';
import logoFungHuaImg from '../assets/logofunghua.png';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const DEFAULT_GALLERY_PHOTOS = [
  {
    id: 'salon-principal',
    category: 'salon',
    badge: 'Salón Principal',
    title: 'Mural del Fénix y Dragón',
    caption:
      'Comedor amplio para almuerzos familiares, celebraciones y banquetes en Antofagasta.',
    src: salonPrincipalImg,
    alt: 'Salón Principal de Restaurant Fung Hua con ambiente acogedor para familias en Antofagasta',
    featuredSpan: 'md:col-span-8 min-h-[340px] md:min-h-[420px]',
  },
  {
    id: 'faroles-casa',
    category: 'salon',
    badge: 'Salón y Ambiente',
    title: 'Tradición y Calidez',
    caption: 'Detalles y ambientación pensados para compartir a la mesa.',
    src: logoFungHuaImg,
    alt: 'Emblema tradicional de Restaurant Fung Hua en Antofagasta',
    featuredSpan: 'md:col-span-4 min-h-[340px] md:min-h-[420px]',
  },
  {
    id: 'wok-te-pan-sau',
    category: 'wok',
    badge: 'Cocina al Wok',
    title: 'Fuego Vivo · Te Pan Sau',
    caption: 'Preparaciones salteadas al instante para sellar sabores y texturas.',
    src: wokImg,
    alt: 'Preparación al wok a fuego vivo en la cocina de Restaurant Fung Hua',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
  {
    id: 'nidos-de-la-casa',
    category: 'especialidades',
    badge: 'Especialidades',
    title: 'Nidos de la Casa',
    caption: 'Porciones generosas y crocantes preparadas para compartir al centro.',
    src: nidosImg,
    alt: 'Nidos de la Casa servido con carnes y vegetales salteados',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
];

const DEFAULT_FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'salon', label: 'Salón y Ambiente' },
  { id: 'wok', label: 'Cocina al Wok' },
  { id: 'especialidades', label: 'Especialidades' },
];

function getCardSpanClass(index, total, customSpan) {
  if (customSpan) return customSpan;
  if (total === 1) return 'md:col-span-12 min-h-[360px]';
  if (index === 0) return 'md:col-span-8 min-h-[340px] md:min-h-[420px]';
  if (index === 1) return 'md:col-span-4 min-h-[340px] md:min-h-[420px]';
  return 'md:col-span-6 min-h-[290px]';
}

export function GalleryPage({ siteContent, onNavigate }) {
  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  const [activeFilter, setActiveFilter] = useState('todas');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const photos = useMemo(() => {
    if (Array.isArray(content.galleryPhotos) && content.galleryPhotos.length > 0) {
      return content.galleryPhotos.map((photo, idx) => ({
        id: photo.id || `gallery-photo-${idx}`,
        category: photo.category || 'especialidades',
        badge: photo.badge || 'Galería',
        title: photo.title || `Foto ${idx + 1}`,
        caption: photo.caption || '',
        src: photo.src || salonPrincipalImg,
        alt: photo.alt || photo.title || 'Fotografía de Restaurant Fung Hua',
        featuredSpan: photo.featuredSpan || '',
      }));
    }
    return DEFAULT_GALLERY_PHOTOS;
  }, [content.galleryPhotos]);

  const filters = useMemo(() => {
    if (Array.isArray(content.galleryFilters) && content.galleryFilters.length > 0) {
      return content.galleryFilters;
    }
    return DEFAULT_FILTERS;
  }, [content.galleryFilters]);

  const visiblePhotos = useMemo(() => {
    if (activeFilter === 'todas') return photos;
    return photos.filter((photo) => photo.category === activeFilter);
  }, [photos, activeFilter]);

  const activeLightboxPhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const eyebrowText = content.galleryEyebrow || 'Galería Fotográfica';
  const titleText = content.galleryPageTitle || 'Galería de Nuestra Casa';
  const subtitleText =
    content.galleryPageSubtitle ||
    'Un recorrido visual por nuestro salón, la cocina al wok y las preparaciones tradicionales en Antofagasta.';

  function handleSelectFilter(filterId) {
    setActiveFilter(filterId);
    setLightboxIndex(null);
  }

  return (
    <div
      id="galeria"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-10 md:pt-14 pb-20 flex flex-col gap-8 md:gap-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-outline-variant pb-7">
        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-6 items-center rounded border border-vermilion/50 bg-vermilion/20 px-2 text-xs font-semibold tracking-widest text-aged-gold">
              {RESTAURANT_CONFIG.brand.chineseTitle}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-aged-gold">
              {eyebrowText}
            </span>
            <span
              className="h-px w-12 sm:w-16 bg-aged-gold/45 hidden sm:inline-block"
              aria-hidden="true"
            />
          </div>

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white text-balance">
            {titleText}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-white text-pretty">
            {subtitleText}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar fotos por categoría"
          className="flex flex-wrap items-center gap-2"
        >
          {filters.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectFilter(filter.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors duration-150 ${
                  isSelected
                    ? 'bg-vermilion text-on-vermilion border-aged-gold/50 shadow-sm'
                    : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-aged-gold hover:text-on-surface'
                }`}
              >
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {visiblePhotos.length === 0 ? (
        <div className="rounded-2xl border border-outline-variant bg-surface-container p-10 text-center space-y-3">
          <p className="text-sm text-on-surface-variant">
            No hay fotografías disponibles en esta categoría por el momento.
          </p>
          <button
            type="button"
            onClick={() => handleSelectFilter('todas')}
            className="inline-flex items-center justify-center rounded-lg bg-vermilion px-4 py-2 text-xs font-semibold text-on-vermilion"
          >
            Ver todas las fotos
          </button>
        </div>
      ) : (
        <section
          aria-label="Fotos de Restaurant Fung Hua"
          className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch"
        >
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={`${getCardSpanClass(
                index,
                visiblePhotos.length,
                photo.featuredSpan
              )} group relative overflow-hidden rounded-2xl bg-lacquer-charcoal border border-outline-variant text-left flex flex-col justify-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-5 sm:p-6 md:p-7 flex items-end justify-between gap-4 w-full">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-black/75 border border-aged-gold/40 text-aged-gold uppercase text-[11px] font-semibold tracking-wider">
                    {photo.badge}
                  </span>
                  <h2 className="font-headline text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {photo.title}
                  </h2>
                  {photo.caption && (
                    <p className="text-xs sm:text-sm text-white/80 max-w-prose leading-relaxed">
                      {photo.caption}
                    </p>
                  )}
                </div>
                <span
                  className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/70 border border-white/20 text-aged-gold shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-lg">zoom_in</span>
                </span>
              </div>
            </button>
          ))}
        </section>
      )}

      {onNavigate && (
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline-variant">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 rounded-lg border border-outline bg-surface-container px-4 py-2 text-xs sm:text-sm font-semibold text-on-surface hover:border-aged-gold transition-colors"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            <span>Volver a la Carta e Inicio</span>
          </button>
        </div>
      )}

      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div className="relative w-full max-w-5xl bg-lacquer-charcoal border border-aged-gold/30 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/15">
              <span className="text-xs font-semibold uppercase tracking-widest text-aged-gold">
                {activeLightboxPhoto.badge}
              </span>
              <button
                type="button"
                aria-label="Cerrar vista ampliada"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white hover:border-aged-gold hover:text-aged-gold transition-colors"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[65svh] overflow-hidden">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                className="w-full h-full max-h-[65svh] object-contain"
              />
            </div>

            <div className="px-5 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
              <div className="flex flex-col gap-1">
                <h3
                  id="lightbox-title"
                  className="font-headline text-xl sm:text-2xl font-semibold text-white"
                >
                  {activeLightboxPhoto.title}
                </h3>
                {activeLightboxPhoto.caption && (
                  <p className="text-xs sm:text-sm text-white/80">
                    {activeLightboxPhoto.caption}
                  </p>
                )}
              </div>

              {visiblePhotos.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) =>
                          (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white hover:border-aged-gold hover:text-aged-gold transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      arrow_back
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Siguiente foto"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length)
                    }
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white hover:border-aged-gold hover:text-aged-gold transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}