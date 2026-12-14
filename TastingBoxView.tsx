import { useState } from 'react';
import { COOKIE_CATALOG, PACK_OPTIONS } from '../data/cookies';
import type { CookieProduct, PackSize } from '../types/store';
import { ArtisanImage } from './ArtisanImage';

interface TastingBoxViewProps {
  initialPackSize: PackSize;
  onAddAssortmentToCart: (
    selections: { cookie: CookieProduct; quantity: number }[],
    packSize: PackSize,
    giftNote: string,
  ) => void;
}

export function TastingBoxView({
  initialPackSize,
  onAddAssortmentToCart,
}: TastingBoxViewProps) {
  const [boxSize, setBoxSize] = useState<PackSize>(initialPackSize);
  const [counts, setCounts] = useState<Record<string, number>>({
    'choc-chips': 1,
    'oreo-suprema': 1,
    'red-velvet': 1,
    smores: 1,
  });
  const [giftNote, setGiftNote] = useState('');

  const totalSelected = Object.values(counts).reduce((sum, n) => sum + n, 0);
  const remaining = Math.max(boxSize - totalSelected, 0);
  const totalPrice = COOKIE_CATALOG.reduce(
    (sum, cookie) => sum + cookie.price * (counts[cookie.id] || 0),
    0,
  );

  const handleStep = (id: string, delta: number) => {
    setCounts((prev) => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next < 0) return prev;
      if (delta > 0 && totalSelected >= boxSize) return prev;
      return { ...prev, [id]: next };
    });
  };

  const handleChangeBoxSize = (size: PackSize) => {
    setBoxSize(size);
    if (totalSelected > size) {
      // Scale down cleanly from the end so selected count never exceeds boxSize
      let excess = totalSelected - size;
      const adjusted = { ...counts };
      for (let i = COOKIE_CATALOG.length - 1; i >= 0 && excess > 0; i--) {
        const id = COOKIE_CATALOG[i].id;
        const canDrop = Math.min(adjusted[id] || 0, excess);
        adjusted[id] = (adjusted[id] || 0) - canDrop;
        excess -= canDrop;
      }
      setCounts(adjusted);
    }
  };

  const handleAutofill = () => {
    const perFlavor = Math.floor(boxSize / COOKIE_CATALOG.length);
    const extra = boxSize % COOKIE_CATALOG.length;
    const next: Record<string, number> = {};
    COOKIE_CATALOG.forEach((c, idx) => {
      next[c.id] = perFlavor + (idx < extra ? 1 : 0);
    });
    setCounts(next);
  };

  const handleSubmitBox = () => {
    const selections = COOKIE_CATALOG.map((cookie) => ({
      cookie,
      quantity: counts[cookie.id] || 0,
    })).filter((s) => s.quantity > 0);

    if (selections.length === 0) return;
    onAddAssortmentToCart(selections, boxSize, giftNote.trim());
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-16 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
            <span className="material-symbols-outlined text-[16px]">
              inventory_2
            </span>
            <span className="text-[11px] leading-[14px] font-bold uppercase tracking-wider">
              Personaliza tu Empaque
            </span>
          </div>
          <h1 className="font-display text-[36px] sm:text-[48px] leading-[42px] sm:leading-[56px] tracking-[-0.02em] text-primary font-normal">
            Arma tu Caja Degustación
          </h1>
          <p className="text-[17px] leading-[26px] text-on-surface-variant">
            Combina tus sabores favoritos en nuestro empaque térmico de autor
            con sello de cera y nota caligráfica opcional.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAutofill}
          className="self-start lg:self-auto px-4 py-2.5 rounded-xl bg-surface-container-high text-primary text-[13px] font-semibold hover:bg-surface-container-highest transition-colors cursor-pointer whitespace-nowrap"
        >
          Completar Surtido Equilibrado
        </button>
      </div>

      {/* Selector de tamaño */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {PACK_OPTIONS.map((opt) => {
          const active = boxSize === opt.size;
          return (
            <button
              key={opt.size}
              type="button"
              onClick={() => handleChangeBoxSize(opt.size)}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary border-primary shadow-md'
                  : 'bg-surface-container-lowest text-primary border-outline-variant/40 hover:border-secondary'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[22px] font-semibold">
                  {opt.label}
                </span>
                <span
                  className={`text-[12px] font-bold tabular-nums ${
                    active ? 'text-secondary-container' : 'text-secondary'
                  }`}
                >
                  {opt.size} piezas
                </span>
              </div>
              <p
                className={`text-[13px] mt-1 ${
                  active ? 'text-on-primary-container' : 'text-on-surface-variant'
                }`}
              >
                {opt.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {COOKIE_CATALOG.map((cookie) => {
            const count = counts[cookie.id] || 0;
            return (
              <div
                key={cookie.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-center gap-4 p-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container shrink-0">
                    <ArtisanImage
                      src={cookie.imageUrl}
                      alt={cookie.name}
                      fallbackLabel={cookie.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-[20px] leading-[26px] text-primary font-semibold truncate">
                      {cookie.name}
                    </h2>
                    <p className="text-[12px] text-on-surface-variant line-clamp-2 mt-0.5">
                      {cookie.description}
                    </p>
                    <span className="inline-block mt-1.5 text-[14px] font-bold text-secondary tabular-nums">
                      ${cookie.price} MXN c/u
                    </span>
                  </div>
                </div>

                <div className="px-4 py-3 bg-surface-container-low/60 flex items-center justify-between border-t border-outline-variant/20">
                  <span className="text-[12px] text-on-surface-variant font-medium">
                    En tu caja:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStep(cookie.id, -1)}
                      disabled={count === 0}
                      aria-label={`Quitar ${cookie.name}`}
                      className="w-8 h-8 rounded-lg bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center text-primary hover:bg-surface-container disabled:opacity-40 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        remove
                      </span>
                    </button>
                    <span className="w-7 text-center font-bold text-primary tabular-nums">
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStep(cookie.id, 1)}
                      disabled={totalSelected >= boxSize}
                      aria-label={`Agregar ${cookie.name}`}
                      className="w-8 h-8 rounded-lg bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center text-primary hover:bg-surface-container disabled:opacity-40 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        add
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:col-span-4 bg-surface-container-lowest rounded-3xl p-6 shadow-lg border border-outline-variant/30 space-y-5 sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
            <div>
              <h3 className="text-[18px] font-bold text-primary">
                Resumen de Caja
              </h3>
              <p className="text-[13px] text-on-surface-variant">
                Capacidad: {boxSize} galletas
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[12px] font-bold tabular-nums">
              {totalSelected} / {boxSize}
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
            <div
              className="h-full bg-secondary rounded-full transition-all duration-300"
              style={{ width: `${(totalSelected / boxSize) * 100}%` }}
            />
          </div>

          <p className="text-[12px] text-on-surface-variant">
            {remaining === 0
              ? '¡Caja completa! Lista para sellarse con cera artesanal.'
              : `Te faltan ${remaining} galleta${remaining > 1 ? 's' : ''} para llenar tu caja de ${boxSize}.`}
          </p>

          <div>
            <label
              htmlFor="tasting-gift-note"
              className="block text-[12px] font-semibold text-primary mb-1.5"
            >
              Nota Caligráfica (Opcional)
            </label>
            <textarea
              id="tasting-gift-note"
              rows={2}
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              placeholder="Ej. ¡Feliz cumpleaños! Disfrútalas tibias."
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-[13px] text-primary focus:outline-none focus:border-secondary resize-none"
            />
          </div>

          <div className="flex items-baseline justify-between pt-3 border-t border-outline-variant/30">
            <span className="text-[15px] font-bold text-primary">
              Valor de esta Caja
            </span>
            <span className="font-display text-[24px] font-bold text-secondary tabular-nums">
              ${totalPrice.toFixed(2)} MXN
            </span>
          </div>

          <button
            type="button"
            disabled={totalSelected === 0}
            onClick={handleSubmitBox}
            className="w-full py-3.5 px-5 rounded-xl bg-primary text-on-primary font-semibold text-[15px] hover:bg-secondary transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">
              add_shopping_cart
            </span>
            <span>Agregar Caja al Pedido</span>
          </button>
        </aside>
      </div>
    </div>
  );
}
