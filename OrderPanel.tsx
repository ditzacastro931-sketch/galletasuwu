import {
  FREE_SHIPPING_THRESHOLD,
  PACK_OPTIONS,
  SHIPPING_BASE,
} from '../data/cookies';
import type { CartItem, PackSize } from '../types/store';

interface OrderPanelProps {
  items: CartItem[];
  packSize: PackSize;
  onChangePackSize: (size: PackSize) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  inDrawer?: boolean;
}

export function OrderPanel({
  items,
  packSize,
  onChangePackSize,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  inDrawer = false,
}: OrderPanelProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const hasFreeShipping = totalItems >= FREE_SHIPPING_THRESHOLD;
  const shipping =
    totalItems === 0 ? 0 : hasFreeShipping ? 0 : SHIPPING_BASE;
  const grandTotal = subtotal + shipping;
  const progressPercent = Math.min(
    (totalItems / FREE_SHIPPING_THRESHOLD) * 100,
    100,
  );

  const remainder = totalItems % packSize;
  const neededForPack =
    remainder === 0 ? packSize : packSize - remainder;
  const packFitsExact = totalItems > 0 && remainder === 0;

  return (
    <div
      className={
        inDrawer
          ? 'flex flex-col h-full'
          : 'bg-surface-container-lowest rounded-3xl p-6 shadow-lg border border-outline-variant/30'
      }
    >
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">
              shopping_bag
            </span>
          </div>
          <div>
            <h3 className="text-[18px] leading-[26px] text-primary font-bold">
              Tu Pedido
            </h3>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              Precios en $ MXN
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] leading-[14px] tracking-[0.06em] font-bold tabular-nums">
          {totalItems} un.
        </span>
      </div>

      {/* Progreso Envío Gratis */}
      <div className="p-3 rounded-xl bg-surface-container-low my-4 space-y-1.5">
        <div className="flex items-center justify-between text-[13px] leading-[20px]">
          <span className="text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary">
              local_shipping
            </span>
            Envío Gratis (min. {FREE_SHIPPING_THRESHOLD}):
          </span>
          <span className="font-bold text-primary tabular-nums">
            {totalItems} / {FREE_SHIPPING_THRESHOLD}
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
          <div
            className="h-full bg-secondary rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p
          className={`text-[12px] ${
            hasFreeShipping
              ? 'text-secondary font-bold'
              : 'text-on-surface-variant font-medium'
          }`}
        >
          {hasFreeShipping
            ? '¡Felicidades! Tienes envío gratis artesanal asegurado.'
            : `Agrega ${FREE_SHIPPING_THRESHOLD - totalItems} galleta${
                FREE_SHIPPING_THRESHOLD - totalItems > 1 ? 's' : ''
              } más para obtener envío gratis.`}
        </p>
      </div>

      {/* Selector de Empaque */}
      <div className="mb-3 space-y-2">
        <div className="flex items-center justify-between text-[12px] text-on-surface-variant">
          <span className="font-semibold text-primary">Empaque de Autor:</span>
          <span className="tabular-nums">Caja de {packSize} un.</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 bg-surface-container-low p-1 rounded-xl">
          {PACK_OPTIONS.map((opt) => {
            const active = packSize === opt.size;
            return (
              <button
                key={opt.size}
                type="button"
                onClick={() => onChangePackSize(opt.size)}
                className={`py-1.5 px-2 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-on-surface-variant leading-snug">
          {packFitsExact ? (
            <>
              ¡Excelente! Tu selección encaja a la perfección en cajas de{' '}
              <strong className="text-secondary">{packSize} unidades</strong>.
            </>
          ) : (
            <>
              Agrega <strong className="text-primary tabular-nums">{neededForPack}</strong>{' '}
              más para completar tu empaque de {packSize} unidades.
            </>
          )}
        </p>
      </div>

      {/* Lista de Galletas */}
      <div
        className={`space-y-2.5 overflow-y-auto cart-scroll pr-1 my-3 ${
          inDrawer ? 'flex-1 min-h-[160px]' : 'max-h-[260px]'
        }`}
      >
        {items.length === 0 ? (
          <div className="py-8 text-center space-y-1">
            <span className="material-symbols-outlined text-[32px] text-on-surface-variant/40">
              cookie
            </span>
            <p className="text-[15px] leading-[24px] text-on-surface-variant">
              Carrito vacío
            </p>
            <p className="text-[13px] leading-[20px] text-outline">
              Selecciona tus sabores y presiona Agregar
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl bg-surface-container-high/60"
            >
              <div className="min-w-0 flex-1 pr-2">
                <p className="text-[15px] leading-[22px] text-primary font-bold truncate">
                  {item.name}
                </p>
                <p className="text-[13px] leading-[20px] text-on-surface-variant tabular-nums">
                  ${item.price.toFixed(2)} c/u &bull; Sub:{' '}
                  <strong className="text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={`Restar ${item.name}`}
                  onClick={() => onUpdateQty(item.id, -1)}
                  className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    remove
                  </span>
                </button>
                <span className="w-6 text-center font-bold text-[15px] text-primary tabular-nums">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Sumar ${item.name}`}
                  onClick={() => onUpdateQty(item.id, 1)}
                  className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    add
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Eliminar ${item.name}`}
                  title="Eliminar sabor"
                  onClick={() => onRemoveItem(item.id)}
                  className="w-7 h-7 ml-1 rounded-lg text-error hover:bg-error-container/50 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Totales */}
      <div className="space-y-2 pt-3 border-t border-outline-variant/30 bg-surface-container-low p-4 rounded-xl">
        <div className="flex justify-between text-[13px] leading-[20px] text-on-surface-variant">
          <span>Subtotal:</span>
          <span className="font-semibold text-primary tabular-nums">
            ${subtotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-[13px] leading-[20px] text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            Envío:
            {hasFreeShipping && (
              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed">
                Gratis
              </span>
            )}
          </span>
          <span className="font-semibold text-primary tabular-nums">
            {totalItems > 0 && hasFreeShipping
              ? '¡GRATIS!'
              : `$${shipping.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between items-baseline pt-2 border-t border-outline-variant/30 text-primary">
          <div>
            <span className="text-[18px] leading-[26px] font-bold">Total</span>
            <p className="text-[11px] text-on-surface-variant">
              Precios netos con empaque
            </p>
          </div>
          <span className="font-display text-[22px] leading-[30px] font-bold text-secondary tabular-nums">
            ${grandTotal.toFixed(2)}
          </span>
        </div>
      </div>

      <button
        type="button"
        disabled={items.length === 0}
        onClick={onCheckout}
        className="w-full mt-4 py-3.5 px-5 rounded-xl bg-primary text-on-primary text-[18px] leading-[26px] font-semibold hover:bg-secondary transition-all shadow-sm active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="material-symbols-outlined text-[20px]">check</span>
        <span>Confirmar Pedido</span>
      </button>
    </div>
  );
}
