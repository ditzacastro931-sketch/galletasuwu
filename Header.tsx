import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/cookies';
import type { ActiveSection } from '../types/store';
import { ArtisanImage } from './ArtisanImage';

interface HeaderProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  totalCartItems: number;
  onOpenQuickOrder: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const NAV_ITEMS: { id: ActiveSection; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'menu', label: 'Menú de Galletas' },
  { id: 'nosotros', label: 'Sobre Nosotros' },
  { id: 'degustacion', label: 'Caja Degustación' },
];

export function Header({
  activeSection,
  onNavigate,
  totalCartItems,
  onOpenQuickOrder,
  onOpenCart,
  onOpenAccount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: ActiveSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(61,35,20,0.06)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
          >
            <ArtisanImage
              src={BRAND_LOGO_URL}
              alt="Logo La Galletería"
              className="h-8 w-auto object-contain"
              isLogo
            />
            <span className="font-display text-[22px] leading-[30px] text-primary tracking-tight font-semibold group-hover:text-secondary transition-colors whitespace-nowrap">
              La Galletería
            </span>
          </button>
        </div>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-[14px] leading-[20px] tracking-[0.01em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "text-primary font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-secondary after:rounded-full"
                    : 'text-on-surface-variant font-semibold hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenQuickOrder}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-secondary text-on-secondary text-[12px] leading-[16px] tracking-[0.04em] font-semibold hover:bg-primary transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pedido Rápido
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Carrito de compras (${totalCartItems} galletas)`}
            className="relative flex items-center justify-center w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-tertiary-container text-on-primary text-[11px] leading-[14px] font-bold flex items-center justify-center tabular-nums">
              {totalCartItems}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Mi cuenta e historial de pedidos"
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-primary hover:bg-secondary transition-colors flex items-center justify-center shrink-0 text-on-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant/30 px-6 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[14px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : 'text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuickOrder();
            }}
            className="w-full mt-2 px-4 py-2.5 rounded-xl bg-secondary text-on-secondary text-[13px] font-semibold text-center"
          >
            Pedido Rápido
          </button>
        </div>
      )}
    </header>
  );
}
