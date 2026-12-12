import { useEffect, useMemo, useRef, useState } from 'react';
import fotoMenu from '../assets/fotofondo5.jpg';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const DEFAULT_MENU_PDF_URL =
  'https://dyeajivtrjxdbywwzgdz.supabase.co/storage/v1/object/public/CARTA/cartafunghua2027.pdf';

const SMOOTH_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function formatCLP(value) {
  return `$${Number(value || 0).toLocaleString('es-CL')} CLP`;
}

function getPeopleCountRank(item) {
  const text = `${item?.name || ''} ${item?.description || ''}`.toUpperCase();
  const match = text.match(/(\d+)\s*PERSONAS?/);
  if (match) {
    return Number(match[1]);
  }
  return Number.MAX_SAFE_INTEGER;
}

function sortMenuItems(list = []) {
  return [...list].sort((a, b) => {
    const rankA = getPeopleCountRank(a);
    const rankB = getPeopleCountRank(b);
    if (rankA !== rankB) {
      return rankA - rankB;
    }
    const orderA = typeof a?.sortOrder === 'number' ? a.sortOrder : 0;
    const orderB = typeof b?.sortOrder === 'number' ? b.sortOrder : 0;
    return orderA - orderB;
  });
}

function useMenuReveal(resetKey = '', threshold = 0.08) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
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
  }, [resetKey, threshold]);

  return [ref, isVisible];
}

function MenuRevealBlock({
  children,
  className = '',
  delayMs = 0,
  yOffset = 18,
  resetKey = '',
}) {
  const [ref, isVisible] = useMenuReveal(resetKey, 0.08);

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

function MenuCardReveal({ children, className = '', delayMs = 0, resetKey = '' }) {
  const [ref, isVisible] = useMenuReveal(resetKey, 0.08);

  return (
    <article
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform, border-color, background-color',
        transitionDuration: '1100ms',
        transitionTimingFunction: SMOOTH_EASING,
        transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
      }}
      className={`motion-reduce:transition-none motion-reduce:transform-none ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {children}
    </article>
  );
}

function EyeIcon({ className = 'w-4 h-4' }) {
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
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function ListViewIcon({ className = 'w-4 h-4' }) {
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
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CardsViewIcon({ className = 'w-4 h-4' }) {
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
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function MenuCatalog({
  categories = [],
  items = [],
  selectedCategoryId,
  onSelectCategory,
  siteContent,
}) {
  const defaultCatId = categories[0]?.id || 'ofertas';
  const [internalCategoryId, setInternalCategoryId] = useState(defaultCatId);
  const [query, setQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState('list');

  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  useEffect(() => {
    if (!categories.length) return;
    const currentId = onSelectCategory ? selectedCategoryId : internalCategoryId;
    const exists = categories.some((cat) => cat.id === currentId);
    if (!exists) {
      const firstId = categories[0].id;
      if (onSelectCategory) {
        onSelectCategory(firstId);
      } else {
        setInternalCategoryId(firstId);
      }
    }
  }, [categories, selectedCategoryId, internalCategoryId, onSelectCategory]);

  const activeCategoryId = onSelectCategory ? selectedCategoryId : internalCategoryId;
  const normalizedQuery = query.trim().toLowerCase();

  const categoryMap = useMemo(() => {
    const map = new Map();
    categories.forEach((cat) => map.set(cat.id, cat.name));
    return map;
  }, [categories]);

  const filteredItems = useMemo(() => {
    const matched = items.filter((item) => {
      const catName = (categoryMap.get(item.categoryId) || '').toLowerCase();
      const matchesQuery =
        !normalizedQuery ||
        (item.name || '').toLowerCase().includes(normalizedQuery) ||
        (item.description || '').toLowerCase().includes(normalizedQuery) ||
        (item.tag || '').toLowerCase().includes(normalizedQuery) ||
        catName.includes(normalizedQuery);

      if (normalizedQuery) return matchesQuery;
      return item.categoryId === activeCategoryId;
    });

    return sortMenuItems(matched);
  }, [items, activeCategoryId, normalizedQuery, categoryMap]);

  const activeCategoryName =
    categories.find((cat) => cat.id === activeCategoryId)?.name || 'Carta';

  const menuEyebrowLabel =
    content.menuEyebrow || 'Carta Actualizada';
  const searchPlaceholderText =
    content.menuSearchPlaceholder || 'Buscar plato, arroz, menú...';
  const searchResultsTitle =
    content.menuSearchResultsTitle || 'Resultados de búsqueda';
  const mobileCategoryPrefix =
    content.menuMobileCategoryLabel || 'Categoría:';
  const mobileAllSearchLabel =
    content.menuMobileAllSearchLabel || 'Todas (búsqueda)';
  const mobileExpandLabel =
    content.menuMobileExpandLabel || 'Cambiar';
  const mobileCollapseLabel =
    content.menuMobileCollapseLabel || 'Ocultar';
  const emptyMessageText =
    content.menuEmptyMessage ||
    'No encontramos platos que coincidan con tu búsqueda.';
  const clearSearchLabel =
    content.menuClearSearchLabel || 'Limpiar búsqueda';
  const availableLabel =
    content.menuAvailableLabel || 'Disponible';
  const soldOutLabel =
    content.menuSoldOutLabel || 'Agotado';
  const viewPdfLabel =
    content.menuViewPdfLabel || 'VER CARTA PDF';
  const menuPdfUrl =
    content.menuPdfUrl ||
    RESTAURANT_CONFIG.contact?.menuPdfUrl ||
    DEFAULT_MENU_PDF_URL;

  const contentResetKey = `${activeCategoryId}-${normalizedQuery}-${viewMode}`;

  function handleSelectCategory(catId) {
    setQuery('');
    if (onSelectCategory) {
      onSelectCategory(catId);
    } else {
      setInternalCategoryId(catId);
    }
    setMobileFiltersOpen(false);
  }

  return (
    <section
      id="carta"
      style={{ backgroundImage: `url(${fotoMenu})` }}
      className="relative z-20 scroll-mt-14 bg-surface bg-cover bg-center bg-no-repeat text-on-surface pt-10 pb-12 sm:pt-12 sm:pb-16 shadow-[0_-30px_60px_rgba(0,0,0,0.85)]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado de categoría activa + Acciones */}
        <MenuRevealBlock delayMs={0} yOffset={16}>
          <div className="flex flex-col justify-between gap-4 border-b border-outline-variant pb-5 sm:pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-vermilion">
                {menuEyebrowLabel} · {RESTAURANT_CONFIG.brand.chineseTitle}
              </p>
              <h2 className="font-headline mt-1 text-3xl font-bold text-white sm:text-4xl">
                {normalizedQuery ? searchResultsTitle : activeCategoryName}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              {/* Selector de vista: Lista (por defecto) o Cards */}
              <div
                role="group"
                aria-label="Cambiar formato de visualización de la carta"
                className="inline-flex shrink-0 rounded-lg border border-white/20 bg-black/65 backdrop-blur-md p-1"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === 'list'
                      ? 'bg-aged-gold text-on-aged-gold shadow-sm'
                      : 'text-on-lacquer-deep/85 hover:text-aged-gold'
                  }`}
                >
                  <ListViewIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Lista</span>
                </button>

                <button
                  type="button"
                  aria-pressed={viewMode === 'cards'}
                  onClick={() => setViewMode('cards')}
                  className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === 'cards'
                      ? 'bg-aged-gold text-on-aged-gold shadow-sm'
                      : 'text-on-lacquer-deep/85 hover:text-aged-gold'
                  }`}
                >
                  <CardsViewIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Cards</span>
                </button>
              </div>

              <a
                href={menuPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-aged-gold/50 bg-black/65 backdrop-blur-md px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-aged-gold hover:bg-aged-gold hover:text-on-aged-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aged-gold"
              >
                <EyeIcon className="w-4 h-4 shrink-0" />
                <span>{viewPdfLabel}</span>
              </a>

              <div className="relative w-full sm:w-72 md:w-80">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-on-surface-variant text-base"
                >
                  search
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholderText}
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-low/95 py-2 pr-3 pl-9 text-sm text-on-surface placeholder:text-outline focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none"
                />
              </div>
            </div>
          </div>
        </MenuRevealBlock>

        {/* Selector desplegable en móvil con cristal negro */}
        <div className="mt-4 md:hidden">
          <button
            type="button"
            aria-expanded={mobileFiltersOpen}
            aria-controls="mobile-category-panel"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-black/65 backdrop-blur-md px-4 py-3 text-left shadow-lg transition-colors hover:border-aged-gold/60"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="material-symbols-outlined text-lg text-aged-gold shrink-0"
                aria-hidden="true"
              >
                tune
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-on-lacquer-deep/75 leading-tight">
                  {mobileCategoryPrefix}
                </span>
                <span className="mt-0.5 text-sm font-bold text-on-lacquer-deep leading-snug break-words">
                  {normalizedQuery ? mobileAllSearchLabel : activeCategoryName}
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-aged-gold shrink-0">
              <span>{mobileFiltersOpen ? mobileCollapseLabel : mobileExpandLabel}</span>
              <span
                className="material-symbols-outlined text-lg transition-transform duration-200"
                aria-hidden="true"
              >
                {mobileFiltersOpen ? 'expand_less' : 'expand_more'}
              </span>
            </span>
          </button>

          {mobileFiltersOpen && (
            <div
              id="mobile-category-panel"
              role="tablist"
              aria-label="Categorías de la carta"
              className="mt-2.5 flex flex-wrap gap-2 rounded-xl border border-white/20 bg-black/75 backdrop-blur-md p-3 shadow-xl"
            >
              {categories.map((cat) => {
                const active = !normalizedQuery && cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-vermilion text-on-vermilion border border-aged-gold/50 shadow-sm'
                        : 'border border-white/15 bg-white/10 text-on-lacquer-deep hover:border-aged-gold/60 hover:text-aged-gold'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Todos los filtros visibles en escritorio con cristal negro */}
        <MenuRevealBlock delayMs={100} yOffset={14}>
          <div
            className="hidden md:flex mt-6 flex-wrap gap-2"
            role="tablist"
            aria-label="Categorías de la carta"
          >
            {categories.map((cat) => {
              const active = !normalizedQuery && cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-vermilion text-on-vermilion border border-aged-gold/50 shadow-md'
                      : 'border border-white/20 bg-black/65 backdrop-blur-md text-on-lacquer-deep hover:border-aged-gold/60 hover:text-aged-gold shadow-sm'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </MenuRevealBlock>

        {/* Contenido: Vacío / Lista horizontal (por defecto) / Cards */}
        {filteredItems.length === 0 ? (
          <MenuRevealBlock
            key={contentResetKey}
            resetKey={contentResetKey}
            delayMs={120}
            yOffset={18}
            className="mt-6 sm:mt-8 rounded-2xl border border-white/20 bg-black/65 backdrop-blur-md p-8 text-center shadow-xl"
          >
            <p className="text-sm font-medium text-on-lacquer-deep/85">
              {emptyMessageText}
            </p>
            {normalizedQuery && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 rounded-lg bg-vermilion px-4 py-2 text-xs font-semibold text-on-vermilion"
              >
                {clearSearchLabel}
              </button>
            )}
          </MenuRevealBlock>
        ) : viewMode === 'list' ? (
          <MenuRevealBlock
            key={contentResetKey}
            resetKey={contentResetKey}
            delayMs={120}
            yOffset={18}
            className="mt-6 sm:mt-8 rounded-2xl border border-white/20 bg-black/70 backdrop-blur-md px-4 py-5 sm:px-7 sm:py-6 shadow-xl"
          >
            <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-wider text-aged-gold mb-3">
              {normalizedQuery ? searchResultsTitle : activeCategoryName}
            </h3>

            <ul className="divide-y divide-white/45 border-y border-white/45">
              {filteredItems.map((item) => {
                const isAvailable = item.available !== false;
                const badgeText =
                  item.tag || (normalizedQuery ? categoryMap.get(item.categoryId) : '');

                return (
                  <li
                    key={item.id}
                    className="py-3 sm:py-3.5 transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                      <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                        <span className="text-sm sm:text-base font-semibold uppercase tracking-wide text-white">
                          {item.name}
                        </span>

                        {(item.description || badgeText || !isAvailable) && (
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            {item.description && (
                              <span className="text-xs sm:text-sm font-normal text-on-lacquer-deep/80 lg:max-w-[76%]">
                                ({item.description})
                              </span>
                            )}

                            {badgeText && (
                              <span className="inline-flex items-center rounded border border-aged-gold/40 bg-aged-gold/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-aged-gold shrink-0">
                                {badgeText}
                              </span>
                            )}

                            {!isAvailable && (
                              <span className="inline-flex items-center rounded border border-rose-400/40 bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-300 shrink-0">
                                {soldOutLabel}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <span
                          className={`sm:hidden text-[11px] font-semibold ${
                            isAvailable ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {isAvailable ? availableLabel : soldOutLabel}
                        </span>
                        <span className="tabular-nums text-sm sm:text-base font-bold text-white whitespace-nowrap">
                          {formatCLP(item.price)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </MenuRevealBlock>
        ) : (
          <div
            key={contentResetKey}
            className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 items-stretch"
          >
            {filteredItems.map((item, idx) => {
              const isAvailable = item.available !== false;
              const badgeText =
                item.tag || (normalizedQuery ? categoryMap.get(item.categoryId) : '');

              return (
                <MenuCardReveal
                  key={item.id}
                  resetKey={contentResetKey}
                  delayMs={Math.min((idx % 3) * 110, 220)}
                  className="relative overflow-hidden flex h-full flex-col justify-between rounded-2xl border border-white/20 bg-gradient-to-br from-white/[0.12] via-black/65 to-black/80 backdrop-blur-md p-4 sm:p-5 shadow-xl hover:-translate-y-0.5 hover:border-aged-gold/65 hover:from-white/[0.16] hover:to-black/85"
                >
                  <div className="min-w-0">
                    {item.imageUrl && (
                      <div className="mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-black/50">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-headline text-xl font-bold leading-snug text-on-lacquer-deep break-words">
                        {item.name}
                      </h3>
                      {badgeText && (
                        <span className="shrink-0 rounded-md border border-aged-gold/40 bg-aged-gold/15 px-2 py-0.5 text-[11px] font-semibold text-aged-gold">
                          {badgeText}
                        </span>
                      )}
                    </div>

                    {item.description && (
                      <p className="mt-2 text-xs leading-relaxed text-on-lacquer-deep/80 sm:text-sm break-words">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/15 pt-3">
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        isAvailable ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isAvailable ? availableLabel : soldOutLabel}
                    </span>
                    <span className="tabular-nums text-base font-bold text-aged-gold text-right">
                      {formatCLP(item.price)}
                    </span>
                  </div>
                </MenuCardReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}