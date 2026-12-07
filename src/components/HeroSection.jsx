import { useEffect, useRef, useState } from 'react';
import fotoMenu from '../assets/fotomobil.webp';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const HERO_FALLBACK_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBNixsOroDh1oV5O_8jV_gIrGiOBN0gI8c1VMmjs2TomcVvg8cASshQkewXvLV9uOdd_rJ5Bo7DGL8mCo7zZsjiRj_eUhGl83UfA-OEoG4ftFjAqknlgME2fsCiSGCvmTlv6HFSXiElNw9oV4no0iNaazqgtBZENukReXV_OheGHXEkyCZ3Y-qmh88QOUEVgarN2yCDAT8zVYAZoQZiCkPHnBBtG5qF5JS1drTwtSfRllYlPOa3A1GbCN4';

const VIDEO_PORTRAIT_9_16 = '/1204.webm';
const VIDEO_LANDSCAPE_16_9 = '/12041.webm';

function getPreferredVideoSrc() {
  if (typeof window === 'undefined') return VIDEO_LANDSCAPE_16_9;
  const isPortraitOrMobile =
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(orientation: portrait)').matches;
  return isPortraitOrMobile ? VIDEO_PORTRAIT_9_16 : VIDEO_LANDSCAPE_16_9;
}

export function HeroSection({ siteContent }) {
  const videoRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(getPreferredVideoSrc);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  useEffect(() => {
    function syncVideoOrientation() {
      const nextSrc = getPreferredVideoSrc();
      setVideoSrc((prev) => {
        if (prev !== nextSrc) {
          setVideoReady(false);
          setVideoFailed(false);
        }
        return nextSrc;
      });
    }

    syncVideoOrientation();
    window.addEventListener('resize', syncVideoOrientation, { passive: true });
    window.addEventListener('orientationchange', syncVideoOrientation, { passive: true });

    return () => {
      window.removeEventListener('resize', syncVideoOrientation);
      window.removeEventListener('orientationchange', syncVideoOrientation);
    };
  }, []);

  function handleTogglePlay() {
    const next = !isPlaying;
    setIsPlaying(next);

    if (videoRef.current && !videoFailed) {
      if (next) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }

  const promoBadgeLabel =
    content.promoBannerBadge || RESTAURANT_CONFIG.defaultSiteContent.promoBannerBadge;
  const promoTitleLabel =
    content.promoBannerTitle || RESTAURANT_CONFIG.defaultSiteContent.promoBannerTitle;
  const eyebrowText =
    content.heroEyebrow ||
    `${RESTAURANT_CONFIG.brand.fullName} · ${RESTAURANT_CONFIG.brand.chineseTitle} · ${RESTAURANT_CONFIG.brand.city}`;
  const heroTitleText =
    content.heroTitle || RESTAURANT_CONFIG.defaultSiteContent.heroTitle;
  const heroSubtitleText =
    content.heroSubtitle || RESTAURANT_CONFIG.defaultSiteContent.heroSubtitle;
  const primaryCtaText = content.heroPrimaryCta || 'Explorar la carta';
  const secondaryCtaText = content.heroSecondaryCta || 'Cómo llegar';
  const scrollHintText = content.heroScrollHint || 'Desliza a la carta';
  const playingLabel = content.heroPlayingLabel || 'En vivo';
  const pausedLabel = content.heroPausedLabel || 'Pausado';
  const parallaxTitleText =
    content.heroParallaxTitle || RESTAURANT_CONFIG.brand.fullName;
  const parallaxSubtitleText =
    content.heroParallaxSubtitle ||
    `${RESTAURANT_CONFIG.brand.chineseTitle} · ${RESTAURANT_CONFIG.brand.city}`;

  return (
    <section
      id="hero"
      className="relative flex flex-col w-full select-none bg-lacquer-deep text-on-lacquer-deep"
    >
      {/* Wrapper de 200vh en desktop SIN overflow-hidden para no romper position: sticky */}
      <div className="relative w-full md:h-[200vh]">
        {/* CAPA 1: Video principal fijo (md:sticky top-0 h-screen z-0) */}
        <div className="relative md:sticky top-0 w-full h-[100svh] md:h-screen flex flex-col justify-between pt-20 pb-6 sm:pt-24 sm:pb-8 overflow-hidden bg-lacquer-deep z-0">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              src={HERO_FALLBACK_IMAGE}
              alt="Cocina tradicional al wok con fuego vivo en Restaurant Fung Hua"
              className={`wok-motion ${!isPlaying ? 'paused' : ''} w-full h-full object-cover object-center ${
                videoReady && !videoFailed ? 'opacity-0' : 'opacity-85'
              } transition-opacity duration-500`}
            />

            {!videoFailed && (
              <video
                key={videoSrc}
                ref={videoRef}
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                onCanPlay={() => setVideoReady(true)}
                onError={() => {
                  setVideoReady(false);
                  setVideoFailed(true);
                }}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                  videoReady ? 'opacity-90' : 'opacity-0'
                }`}
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-lacquer-deep/85 via-lacquer-deep/35 to-lacquer-deep/60"
            />
          </div>

          {/* Contenido editorial */}
          <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 pt-2 md:pt-0 md:my-auto md:py-4">
            <div className="max-w-2xl flex flex-col gap-3 sm:gap-5">
              {content.promoBannerActive !== false && (
                <div className="hidden md:inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-vermilion/95 text-on-vermilion border border-aged-gold/50 shadow-sm">
                  <span
                    className="material-symbols-outlined text-sm text-aged-gold shrink-0"
                    aria-hidden="true"
                  >
                    local_fire_department
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider line-clamp-1">
                    {promoBadgeLabel}
                    {promoTitleLabel ? ` · ${promoTitleLabel}` : ''}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-1.5 sm:gap-2">
                <p className="hidden md:block text-xs font-semibold text-aged-gold uppercase tracking-widest">
                  {eyebrowText}
                </p>
                <h1 className="font-headline text-2xl sm:text-4xl lg:text-[54px] lg:leading-[58px] font-bold tracking-tight text-on-lacquer-deep text-balance">
                  {heroTitleText}
                </h1>
              </div>

              <p className="text-xs sm:text-base leading-relaxed text-on-lacquer-deep/90 max-w-xl text-pretty">
                {heroSubtitleText}
              </p>
            </div>
          </div>

          {/* Barra inferior */}
          <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 flex items-end justify-between md:grid md:grid-cols-3 gap-3 pt-4">
            {/* Esquina inferior izquierda: en móvil "Desliza a la carta" con flechas; en desktop botones */}
            <div className="flex items-center justify-start gap-3 sm:gap-4">
              <a
                href="#carta"
                className="md:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-on-lacquer-deep/90 hover:text-aged-gold transition-colors"
              >
                <span>{scrollHintText}</span>
                <span
                  className="material-symbols-outlined text-base scroll-bob text-aged-gold"
                  aria-hidden="true"
                >
                  keyboard_double_arrow_down
                </span>
              </a>

              <a
                href="#carta"
                className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-vermilion text-on-vermilion hover:bg-primary-container hover:text-on-primary-container transition-colors duration-150 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold"
              >
                <span>{primaryCtaText}</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_downward
                </span>
              </a>

              <a
                href="#ubicacion"
                className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-aged-gold/70 bg-lacquer-charcoal/80 text-on-lacquer-charcoal hover:bg-aged-gold hover:text-on-aged-gold transition-colors duration-150 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  location_on
                </span>
                <span>{secondaryCtaText}</span>
              </a>
            </div>

            {/* Centro inferior en desktop: Desliza a la carta con flechas */}
            <div className="hidden md:flex justify-center">
              <a
                href="#carta"
                className="inline-flex flex-col items-center gap-1 text-xs font-semibold text-on-lacquer-deep/85 hover:text-aged-gold transition-colors"
              >
                <span>{scrollHintText}</span>
                <span
                  className="material-symbols-outlined text-base scroll-bob text-aged-gold"
                  aria-hidden="true"
                >
                  keyboard_double_arrow_down
                </span>
              </a>
            </div>

            {/* Esquina inferior derecha: botón En vivo / Pausado */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Pausar o reanudar video de fondo"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-lacquer-charcoal/85 text-on-lacquer-charcoal border border-outline/60 hover:border-aged-gold transition-colors duration-150 shrink-0"
              >
                <span
                  className="material-symbols-outlined text-base text-aged-gold"
                  aria-hidden="true"
                >
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
                <span className="text-[11px] font-semibold">
                  {isPlaying ? playingLabel : pausedLabel}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* CAPA 2: Segunda imagen que sube y tapa el video en escritorio (z-20) */}
        <div className="hidden md:block absolute bottom-0 left-0 z-20 w-full h-screen overflow-hidden shadow-[0_-30px_60px_rgba(0,0,0,0.9)] bg-lacquer-deep">
          <img
            src={fotoMenu}
            alt="Ambiente y tradición de Restaurant Fung Hua"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35 pointer-events-none" />

          <div className="absolute bottom-24 right-12 z-30 text-right pointer-events-none">
            <h3 className="font-headline text-2xl lg:text-3xl text-white tracking-wide font-semibold drop-shadow-md">
              {parallaxTitleText}
            </h3>
            <p className="text-xs lg:text-sm uppercase tracking-[0.25em] text-aged-gold mt-1 font-medium drop-shadow">
              {parallaxSubtitleText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}