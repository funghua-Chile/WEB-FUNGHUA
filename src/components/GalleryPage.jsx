import { useEffect, useMemo, useRef, useState } from 'react';
import wokImg from '../assets/wok.webp';
import nidosImg from '../assets/nidos.webp';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const webpModules = import.meta.glob('../assets/*.webp', { eager: true });

function getLocalWebp(fileName) {
  const mod = webpModules[`../assets/${fileName}`];
  return mod?.default || null;
}

const PLATES_META = [
  { file: '1.webp', title: 'Siu Mai / Dim Sum al Vapor', caption: 'Bocados rellenos al estilo tradicional de la casa.' },
  { file: '2.webp', title: 'Salteado de Camarones y Verduras', caption: 'Camarones salteados al wok con vegetales frescos.' },
  { file: '3.webp', title: 'Wantán Frito Crujiente', caption: 'Dorados al punto exacto para acompañar a la mesa.' },
  { file: '4.webp', title: 'Te Pan Sau a la Plancha', caption: 'Preparación caliente en plancha de hierro.' },
  { file: '5.webp', title: 'Especialidad Asada con Vegetales', caption: 'Presentación tradicional con vegetales y salsa de la casa.' },
  { file: '6.webp', title: 'Nido Crocante con Carne y Brócoli', caption: 'Canasta crujiente con salteado al wok.' },
  { file: '7.webp', title: 'Arrollados Primavera', caption: 'Masa dorada y crujiente rellena al estilo clásico.' },
  { file: '8.webp', title: 'Arroz Chaufán y Carne Salteada', caption: 'Arroz salteado al wok acompañado de carne y salsas.' },
  { file: '9.webp', title: 'Pollo Glaseado Tradicional', caption: 'Preparación salteada al wok servida recién hecha.' },
];

const EXTRA_SALON_META = {
  '14.webp': {
    title: 'Salón Principal y Mesas',
    caption: 'Comedor acogedor para almuerzos familiares, celebraciones y encuentros en Antofagasta.',
    featuredSpan: 'md:col-span-8 min-h-[340px] md:min-h-[420px]',
  },
  '10.webp': {
    title: 'Fachada y Salón Tradicional',
    caption: 'Arquitectura y calidez de Restaurant Fung Hua en Antofagasta.',
    featuredSpan: 'md:col-span-4 min-h-[340px] md:min-h-[420px]',
  },
  '11.webp': {
    title: 'Ambiente Tradicional de la Casa',
    caption: 'Decoración y calidez pensada para compartir a la mesa.',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
  '12.webp': {
    title: 'Espacio para Grupos y Familias',
    caption: 'Distribución cómoda para reuniones y banquetes.',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
  '13.webp': {
    title: 'Detalles de Nuestro Salón',
    caption: 'Hospitalidad y tradición en Av. Bernardo O’Higgins 1308.',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
};

const salonGalleryPhotos = ['14.webp', '10.webp', '11.webp', '12.webp', '13.webp']
  .map((file, idx) => {
    const src = getLocalWebp(file);
    if (!src) return null;
    const meta = EXTRA_SALON_META[file];
    return {
      id: `salon-${file.replace('.webp', '')}-${idx}`,
      category: 'salon',
      title: meta.title,
      caption: meta.caption,
      src,
      alt: `${meta.title} — Restaurant Fung Hua Antofagasta`,
      featuredSpan: meta.featuredSpan,
    };
  })
  .filter(Boolean);

const plateGalleryPhotos = PLATES_META.map(({ file, title, caption }, idx) => {
  const src = getLocalWebp(file);
  if (!src) return null;
  return {
    id: `plato-${idx + 1}`,
    category: 'platos',
    title,
    caption,
    src,
    alt: `${title} — Restaurant Fung Hua Antofagasta`,
    featuredSpan: 'md:col-span-4 min-h-[290px]',
  };
}).filter(Boolean);

const DEFAULT_GALLERY_PHOTOS = [
  ...salonGalleryPhotos,
  ...plateGalleryPhotos,
  {
    id: 'nidos-de-la-casa',
    category: 'especialidades',
    title: 'Nidos de la Casa',
    caption: 'Porciones generosas y crocantes preparadas para compartir al centro.',
    src: nidosImg,
    alt: 'Nidos de la Casa servido con carnes y vegetales salteados',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
  {
    id: 'wok-especialidad',
    category: 'especialidades',
    title: 'Fuego Vivo · Te Pan Sau',
    caption: 'Preparaciones salteadas al instante para sellar sabores y texturas.',
    src: wokImg,
    alt: 'Preparación al wok a fuego vivo en la cocina de Restaurant Fung Hua',
    featuredSpan: 'md:col-span-6 min-h-[290px]',
  },
];

const DEFAULT_FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'salon', label: 'Salón y Ambiente' },
  { id: 'platos', label: 'Platos' },
  { id: 'especialidades', label: 'Especialidades' },
];

function normalizeCategory(rawCategory, title = '', badge = '') {
  const val = String(rawCategory || '').toLowerCase().trim();
  if (val === 'salon' || val === 'salón') return 'salon';
  if (val === 'platos' || val === 'plato' || val === 'wok') return 'platos';
  if (val === 'especialidades' || val === 'especialidad') return 'especialidades';

  const text = `${title} ${badge}`.toLowerCase();
  if (text.includes('salón') || text.includes('salon') || text.includes('ambiente') || text.includes('fachada')) {
    return 'salon';
  }
  if (
    text.includes('siu mai') ||
    text.includes('dim sum') ||
    text.includes('wantán') ||
    text.includes('wantan') ||
    text.includes('chaufán') ||
    text.includes('chaufa') ||
    text.includes('arrollado') ||
    text.includes('camarones') ||
    text.includes('pollo') ||
    text.includes('te pan sau')
  ) {
    return 'platos';
  }
  return 'especialidades';
}

function getCardSpanClass(index, total, customSpan, activeFilter) {
  if (activeFilter === 'platos') {
    return customSpan || 'md:col-span-4 min-h-[290px]';
  }
  if (customSpan) return customSpan;
  if (total === 1) return 'md:col-span-12 min-h-[360px]';
  if (index === 0) return 'md:col-span-8 min-h-[340px] md:min-h-[420px]';
  if (index === 1) return 'md:col-span-4 min-h-[340px] md:min-h-[420px]';
  return 'md:col-span-6 min-h-[290px]';
}

function GalleryRevealCard({ photo, index, spanClass, onOpen }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
    if (inViewport) {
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
        threshold: 0.08,
        rootMargin: '0px 0px 40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const staggerDelayMs = Math.min((index % 3) * 80, 240);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      style={{ transitionDelay: isVisible ? `${staggerDelayMs}ms` : '0ms' }}
      className={`${spanClass} group relative overflow-hidden rounded-2xl bg-lacquer-charcoal border border-outline-variant text-left flex flex-col justify-end transition-all duration-700 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-7 scale-[0.985]'
      }`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${
          isVisible ? 'scale-100' : 'scale-105'
        }`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
        aria-hidden="true"
      />
      <div className="relative z-10 p-5 sm:p-6 md:p-7 flex items-end justify-between gap-4 w-full">
        <div className="flex flex-col gap-1.5 min-w-0">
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
  );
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
      return content.galleryPhotos.map((photo, idx) => {
        const title = photo.title || `Foto ${idx + 1}`;
        const category = normalizeCategory(photo.category, title, photo.badge);
        return {
          id: photo.id || `gallery-photo-${idx}`,
          category,
          title,
          caption: photo.caption || '',
          src: photo.src || salonGalleryPhotos[0]?.src || nidosImg,
          alt: photo.alt || title || 'Fotografía de Restaurant Fung Hua',
          featuredSpan: photo.featuredSpan || '',
        };
      });
    }
    return DEFAULT_GALLERY_PHOTOS;
  }, [content.galleryPhotos]);

  const filters = useMemo(() => {
    const baseFilters =
      Array.isArray(content.galleryFilters) && content.galleryFilters.length > 0
        ? content.galleryFilters
        : DEFAULT_FILTERS;

    return baseFilters.map((f) =>
      f.id === 'wok' ? { ...f, id: 'platos', label: 'Platos' } : f
    );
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
    'Un recorrido visual por nuestro salón, nuestros platos y las preparaciones tradicionales en Antofagasta.';

  function handleSelectFilter(filterId) {
    setActiveFilter(filterId);
    setLightboxIndex(null);
  }

  return (
    <div
      id="galeria"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-10 md:pt-14 pb-20 flex flex-col gap-6 md:gap-8"
    >
      <div className="flex flex-col gap-3 max-w-2xl border-b border-outline-variant pb-7">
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

      {/* Filtros centrados tipo navbar bajo la línea divisoria y sobre las imágenes */}
      <nav
        aria-label="Filtrar fotos por categoría"
        className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 py-1"
      >
        {filters.map((filter) => {
          const isSelected = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => handleSelectFilter(filter.id)}
              className={`group relative bg-transparent border-0 p-0 pb-2 text-xs sm:text-sm tracking-wide transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold rounded-sm ${
                isSelected
                  ? 'text-aged-gold font-semibold'
                  : 'text-white/75 font-medium hover:text-white'
              }`}
            >
              <span>{filter.label}</span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-center bg-aged-gold transition-transform duration-300 ease-out ${
                  isSelected
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          );
        })}
      </nav>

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
            <GalleryRevealCard
              key={`${activeFilter}-${photo.id}`}
              photo={photo}
              index={index}
              spanClass={getCardSpanClass(
                index,
                visiblePhotos.length,
                photo.featuredSpan,
                activeFilter
              )}
              onOpen={() => setLightboxIndex(index)}
            />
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
            <div className="flex items-center justify-end px-5 sm:px-6 py-4 border-b border-white/15">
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