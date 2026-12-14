import { HERO_TRAY_URL } from '../data/cookies';
import { ArtisanImage } from './ArtisanImage';

interface HeroSectionProps {
  onExploreMenu: () => void;
}

export function HeroSection({ onExploreMenu }: HeroSectionProps) {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
            <span className="material-symbols-outlined text-[16px]">bakery_dining</span>
            <span className="text-[11px] leading-[14px] font-bold uppercase tracking-wider">
              Recién Salidas del Horno
            </span>
          </div>

          <h1 className="font-display text-[38px] sm:text-[56px] leading-[44px] sm:leading-[64px] tracking-[-0.02em] text-primary font-normal [text-wrap:balance]">
            Nuestro Menú Artesanal
          </h1>

          <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
            Elaboradas a mano cada mañana con ingredientes premium. Selecciona tus
            favoritas y recíbelas calientitas y recién horneadas.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-on-surface-variant text-[13px] leading-[20px]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                check_circle
              </span>
              <span>Precios en pesos mexicanos ($ MXN)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                local_shipping
              </span>
              <span>Envío gratis a partir de 5 galletas</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={onExploreMenu}
            className="w-full text-left relative rounded-3xl overflow-hidden shadow-xl bg-surface-container-high aspect-square block group cursor-pointer"
          >
            <ArtisanImage
              src={HERO_TRAY_URL}
              alt="Surtido de galletas artesanales recién horneadas"
              fallbackLabel="Bandeja del Día"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-sm flex items-center justify-between">
              <span className="text-[12px] leading-[16px] tracking-[0.04em] text-primary font-bold">
                Bandeja del Día
              </span>
              <span className="text-[13px] leading-[20px] text-secondary font-semibold">
                4 Sabores de Autor
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
