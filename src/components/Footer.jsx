import logoFungHuaImg from '../assets/logofunghua.png';
import { RESTAURANT_CONFIG } from '../config/restaurant.config';

export function Footer({ siteContent }) {
  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  const descriptionText =
    content.footerDescription ||
    'Alta cocina china tradicional en el corazón de Antofagasta. Calidad, fuego de wok y hospitalidad familiar.';

  const addressHeading =
    content.footerAddressHeading || 'Dirección y Horarios';

  const addressText =
    content.footerAddressText || RESTAURANT_CONFIG.contact.address;

  const copyrightText =
    content.footerCopyright ||
    `© 2026 ${RESTAURANT_CONFIG.brand.fullName} (${RESTAURANT_CONFIG.brand.chineseTitle}). Todos los derechos reservados.`;

  return (
    <footer className="bg-lacquer-deep text-on-lacquer-deep border-t border-aged-gold/30 py-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Columna izquierda: marca + descripción y logo móvil a la derecha */}
          <div className="md:col-span-5 flex items-start justify-between gap-3 md:block">
            <div className="flex-1 min-w-0 flex flex-col gap-1.5">
              <p className="font-headline text-lg font-semibold leading-snug text-aged-gold">
                {RESTAURANT_CONFIG.brand.fullName} · {RESTAURANT_CONFIG.brand.chineseTitle}
              </p>
              <p className="text-xs text-on-lacquer-deep/80 max-w-sm leading-relaxed">
                {descriptionText}
              </p>
            </div>
            <img
              src={logoFungHuaImg}
              alt={`Logo ${RESTAURANT_CONFIG.brand.fullName}`}
              className="md:hidden h-12 w-auto max-w-[96px] object-contain shrink-0 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Columna central: dirección y horarios */}
          <div className="md:col-span-4 flex flex-col gap-1.5">
            <h3 className="text-base font-semibold text-aged-gold">{addressHeading}</h3>
            <p className="text-xs text-on-lacquer-deep/85">
              {addressText}
            </p>
            {RESTAURANT_CONFIG.schedule.map((slot) => (
              <p key={slot.id} className="text-xs text-on-lacquer-deep/85 tabular-nums">
                {slot.days}: {slot.hours}
              </p>
            ))}
          </div>

          {/* Esquina superior derecha en escritorio: sin cambios */}
          <div className="hidden md:flex md:col-span-3 items-start justify-start md:justify-end">
            <img
              src={logoFungHuaImg}
              alt={`Logo ${RESTAURANT_CONFIG.brand.fullName}`}
              className="h-16 sm:h-20 w-auto max-w-[140px] object-contain shrink-0 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-aged-gold/15">
          <p className="text-xs text-on-lacquer-deep/60">
            {copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
}