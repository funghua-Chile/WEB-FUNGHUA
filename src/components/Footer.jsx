import { RESTAURANT_CONFIG } from '../config/restaurant.config';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAHwNGZoyxnhousDPXbIG95yAG8P6sBi5osDMhmBeeCNKWS1f6Y7hvntstxwXDARxpQqprEI0fiRkFpvf5HjIOUlBwffjeOR43dzZ_73UUwtnRdlGqGEPVPV4jgyNZwJvG_TLdWhr1Ekrwyg4ktN8hGR3zgcn6KDwNAzBufNL8_rhWG2TxkIhFtj_8UJNyFVg3R148SCbOzdbjoqgTbmdJk0-STNtl1Tl-5it0E6QLG4ctEoJ1-YRVjfEQ';

export function Footer({ siteContent }) {
  const content = {
    ...RESTAURANT_CONFIG.defaultSiteContent,
    ...siteContent,
  };

  const whatsappMessage =
    content.footerWhatsappMessage ||
    'Hola Restaurant Fung Hua, quisiera consultar por la carta, menús familiares o disponibilidad.';

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const descriptionText =
    content.footerDescription ||
    'Alta cocina china tradicional en el corazón de Antofagasta. Calidad, fuego de wok y hospitalidad familiar.';

  const addressHeading =
    content.footerAddressHeading || 'Dirección y Horarios';

  const addressText =
    content.footerAddressText || RESTAURANT_CONFIG.contact.address;

  const whatsappButtonLabel =
    content.footerWhatsappLabel || 'WhatsApp Directo';

  const copyrightText =
    content.footerCopyright ||
    `© 2026 ${RESTAURANT_CONFIG.brand.fullName} (${RESTAURANT_CONFIG.brand.chineseTitle}). Todos los derechos reservados.`;

  return (
    <footer className="bg-lacquer-deep text-on-lacquer-deep border-t border-aged-gold/30 py-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="flex flex-col gap-2">
          <img
            src={LOGO_URL}
            alt={RESTAURANT_CONFIG.brand.fullName}
            className="h-14 w-auto object-contain self-start"
          />
          <p className="text-xs text-on-lacquer-deep/80 max-w-xs leading-relaxed">
            {descriptionText}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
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

        <div className="flex flex-col gap-4 md:items-end">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-jade text-on-jade hover:opacity-90 transition-opacity text-xs font-semibold"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              chat
            </span>
            <span>{whatsappButtonLabel}</span>
          </a>

          <p className="text-xs text-on-lacquer-deep/60">
            {copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
}