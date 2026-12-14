import { COOKIE_CATALOG, HERO_TRAY_URL } from '../data/cookies';
import { ArtisanImage } from './ArtisanImage';

interface AboutViewProps {
  onGoToMenu: () => void;
  onOpenCatering: () => void;
}

const CRAFT_PILLARS = [
  {
    icon: 'bakery_dining',
    title: 'Fermentación Lenta en Frío',
    detail:
      'Cada masa reposa 24 horas antes del horneado para concentrar notas tostadas de mantequilla y caramelo.',
  },
  {
    icon: 'eco',
    title: 'Ingredientes de Origen Ético',
    detail:
      'Trabajamos con mantequilla de pastoreo, cacao belga al 70%, sal marina de Colima y vainilla natural.',
  },
  {
    icon: 'local_fire_department',
    title: 'Dos Hornadas Cada Día',
    detail:
      'Salimos del horno a las 08:30 AM y a las 04:00 PM para garantizar centros fundentes y bordes crujientes.',
  },
];

export function AboutView({ onGoToMenu, onOpenCatering }: AboutViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-16 space-y-14">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
            <span className="material-symbols-outlined text-[16px]">storefront</span>
            <span className="text-[11px] leading-[14px] font-bold uppercase tracking-wider">
              Nuestro Obrador Artesanal
            </span>
          </div>

          <h1 className="font-display text-[38px] sm:text-[52px] leading-[46px] sm:leading-[60px] tracking-[-0.02em] text-primary font-normal [text-wrap:balance]">
            Horneamos en pequeños lotes para llegar aún tibias
          </h1>

          <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
            En La Galletería creemos que una galleta excepcional nace de la
            paciencia: mantequilla avellanada al punto exacto, chocolate picado
            a cuchillo y empaques pensados para conservar el calor del horno.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onGoToMenu}
              className="px-5 py-3 rounded-xl bg-primary text-on-primary text-[14px] font-semibold hover:bg-secondary transition-colors shadow-sm cursor-pointer"
            >
              Ver Menú de Hoy
            </button>
            <button
              type="button"
              onClick={onOpenCatering}
              className="px-5 py-3 rounded-xl bg-surface-container-high text-primary text-[14px] font-semibold hover:bg-surface-container-highest transition-colors cursor-pointer"
            >
              Eventos &amp; Regalos Corporativos
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden shadow-xl bg-surface-container-high aspect-square">
            <ArtisanImage
              src={HERO_TRAY_URL}
              alt="Obrador La Galletería"
              fallbackLabel="Obrador Central"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-sm flex items-center justify-between">
              <span className="text-[12px] font-bold text-primary">
                Calle del Confit 14
              </span>
              <span className="text-[12px] text-secondary font-semibold">
                Obrador Central
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CRAFT_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">
                {pillar.icon}
              </span>
            </div>
            <h2 className="font-display text-[22px] leading-[30px] text-primary font-semibold">
              {pillar.title}
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              {pillar.detail}
            </p>
          </div>
        ))}
      </section>

      <section className="bg-surface-container-high rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-secondary">
              Ficha Técnica del Obrador
            </span>
            <h2 className="font-display text-[28px] leading-[36px] text-primary font-semibold mt-1">
              Nuestras 4 Variedades de Autor
            </h2>
          </div>
          <span className="text-[13px] text-on-surface-variant">
            Peso artesanal de 115 g a 130 g por pieza
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COOKIE_CATALOG.map((cookie) => (
            <div
              key={cookie.id}
              className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/30 space-y-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-[19px] leading-[26px] text-primary font-semibold">
                  {cookie.name}
                </h3>
                <span className="text-[13px] font-bold text-secondary tabular-nums shrink-0">
                  ${cookie.price}
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant leading-relaxed">
                {cookie.tastingNotes}
              </p>
              <div className="pt-2 border-t border-outline-variant/20 text-[11px] text-outline flex items-center justify-between tabular-nums">
                <span>{cookie.weightGrams} g</span>
                <span>{cookie.bakingTime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
