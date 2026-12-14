import { useState } from 'react';
import type { CookieProduct } from '../types/store';
import { ArtisanImage } from './ArtisanImage';

interface CookieCardProps {
  cookie: CookieProduct;
  onAddToCart: (cookie: CookieProduct, quantity: number) => void;
  onInspectCookie: (cookie: CookieProduct) => void;
}

export function CookieCard({
  cookie,
  onAddToCart,
  onInspectCookie,
}: CookieCardProps) {
  const [quantity, setQuantity] = useState(1);

  const handleMinus = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handlePlus = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAdd = () => {
    onAddToCart(cookie, quantity);
    setQuantity(1);
  };

  return (
    <article className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group border border-outline-variant/30">
      <div>
        <div
          onClick={() => onInspectCookie(cookie)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onInspectCookie(cookie);
            }
          }}
          aria-label={`Ver detalles de ${cookie.name}`}
          className="relative h-56 w-full overflow-hidden bg-surface-container cursor-pointer"
        >
          <ArtisanImage
            src={cookie.imageUrl}
            alt={cookie.name}
            fallbackLabel={cookie.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-surface-container-lowest/95 backdrop-blur-sm text-primary text-[18px] leading-[26px] font-bold shadow-sm tabular-nums">
            ${cookie.price} MXN
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h2
              onClick={() => onInspectCookie(cookie)}
              className="font-display text-[22px] leading-[30px] text-primary font-semibold group-hover:text-secondary transition-colors cursor-pointer"
            >
              {cookie.name}
            </h2>
          </div>
          <p className="text-[13px] leading-[20px] text-on-surface-variant mb-3">
            {cookie.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 bg-surface-container-low/50 mt-auto flex items-center justify-between gap-3">
        <div className="flex items-center bg-surface-container-lowest rounded-xl shadow-inner p-1 border border-outline-variant/30">
          <button
            type="button"
            aria-label={`Restar una ${cookie.name}`}
            onClick={handleMinus}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-primary hover:bg-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">remove</span>
          </button>
          <span className="w-8 text-center text-[18px] leading-[26px] text-primary font-bold tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            aria-label={`Sumar una ${cookie.name}`}
            onClick={handlePlus}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-primary hover:bg-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-on-primary hover:bg-secondary text-[12px] leading-[16px] tracking-[0.04em] font-semibold transition-colors shadow-sm active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]">
            add_shopping_cart
          </span>
          <span>Agregar</span>
        </button>
      </div>
    </article>
  );
}
