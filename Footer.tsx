import { BRAND_LOGO_URL } from '../data/cookies';
import { ArtisanImage } from './ArtisanImage';

interface FooterProps {
  onOpenLegalModal: (topic: 'legal' | 'envios') => void;
}

export function Footer({ onOpenLegalModal }: FooterProps) {
  return (
    <footer className="w-full bg-surface-container-low mt-20 pt-16 pb-12 shadow-[0_-1px_6px_rgba(61,35,20,0.03)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ArtisanImage
                src={BRAND_LOGO_URL}
                alt="Logo La Galletería"
                className="h-7 w-auto object-contain"
                isLogo
              />
              <span className="font-display text-[22px] leading-[30px] text-primary font-semibold">
                La Galletería
              </span>
            </div>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              Elaboración artesanal en pequeños lotes diarios. Ingredientes de
              origen ético, mantequilla de pastoreo y chocolate puro al 70%.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-[18px] leading-[26px] text-primary font-semibold">
              Horneado Fresco
            </h3>
            <ul className="space-y-2.5 text-[13px] leading-[20px] text-on-surface-variant">
              <li>
                <span className="font-semibold text-on-surface">
                  Tanda Matutina:
                </span>{' '}
                08:30 AM - Salida de hornos de leña
              </li>
              <li>
                <span className="font-semibold text-on-surface">
                  Tanda Vespertina:
                </span>{' '}
                04:00 PM - Galletas tibias al momento
              </li>
              <li>
                <span className="font-semibold text-on-surface">
                  Lunes a Sábado:
                </span>{' '}
                08:00 AM – 08:00 PM
              </li>
              <li>
                <span className="font-semibold text-on-surface">Domingos:</span>{' '}
                09:00 AM – 03:00 PM
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-[18px] leading-[26px] text-primary font-semibold">
              Contacto &amp; Obrador
            </h3>
            <div className="space-y-2 text-[13px] leading-[20px] text-on-surface-variant">
              <p className="flex items-center gap-2">
                <span>Calle del Confit 14, Obrador Central</span>
              </p>
              <p className="flex items-center gap-2">
                <span>+34 912 345 678</span>
              </p>
              <p className="flex items-center gap-2">
                <span>hola@lagalleteria.com</span>
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-[18px] leading-[26px] text-primary font-semibold">
              Pago Seguro
            </h3>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              Aceptamos las principales formas de pago con cifrado bancario
              seguro de 256 bits.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-[12px] text-on-surface-variant font-semibold">
              <span>Visa</span>
              <span aria-hidden="true">·</span>
              <span>Mastercard</span>
              <span aria-hidden="true">·</span>
              <span>Transferencia</span>
              <span aria-hidden="true">·</span>
              <span>Efectivo</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] leading-[20px] text-on-surface-variant">
          <p>© {new Date().getFullYear()} La Galletería Obrador Artesanal.</p>
          <div className="flex items-center gap-6 text-[11px] leading-[14px] tracking-[0.06em] font-bold uppercase">
            <button
              type="button"
              onClick={() => onOpenLegalModal('legal')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Aviso Legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('envios')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Envíos y Entregas
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
