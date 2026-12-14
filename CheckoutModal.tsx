import type { ConfirmedOrder } from '../types/store';

interface CheckoutModalProps {
  order: ConfirmedOrder | null;
  onClose: () => void;
  onNewOrder: () => void;
}

export function CheckoutModal({
  order,
  onClose,
  onNewOrder,
}: CheckoutModalProps) {
  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-3xl p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar confirmación"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-secondary-fixed text-on-secondary-fixed mx-auto flex items-center justify-center shadow-inner">
            <span className="material-symbols-outlined material-symbols-filled text-[36px]">
              check_circle
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] leading-[14px] uppercase tracking-widest text-secondary font-bold">
              ¡Orden Recibida con Éxito!
            </span>
            <h3
              id="checkout-modal-title"
              className="font-display text-[28px] leading-[36px] text-primary font-semibold"
            >
              Horneando tu pedido
            </h3>
            <p className="text-[15px] leading-[24px] text-on-surface-variant">
              Nuestro maestro galletero ya está precalentando la bandeja para
              tu selección.
            </p>
          </div>

          <div className="bg-surface-container-low rounded-2xl p-5 text-left space-y-3 text-[13px] leading-[20px]">
            <div className="flex justify-between pb-2 border-b border-outline-variant/30">
              <span className="text-on-surface-variant">Código de Orden:</span>
              <span className="font-mono font-bold text-primary tabular-nums">
                {order.orderId}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-on-surface-variant">
                Galletas Seleccionadas:
              </span>
              <span className="font-semibold text-primary tabular-nums">
                {order.totalItems} galletas recién horneadas
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-on-surface-variant">
                Empaque Seleccionado:
              </span>
              <span className="font-semibold text-primary">
                Presentación en Empaque de {order.packSize} un.
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-on-surface-variant">Tipo de Envío:</span>
              <span className="font-semibold text-primary">
                {order.shipping === 0
                  ? 'Envío Gratuito Obrador'
                  : 'Exprés con mensajería ($2.00)'}
              </span>
            </div>

            {order.giftNote && (
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant shrink-0">
                  Nota Caligráfica:
                </span>
                <span className="font-medium text-primary text-right italic">
                  &ldquo;{order.giftNote}&rdquo;
                </span>
              </div>
            )}

            <div className="flex justify-between pt-2 border-t border-outline-variant/30 text-[18px] leading-[26px] font-bold text-primary">
              <span>Total Cancelado:</span>
              <span className="text-secondary tabular-nums">
                ${order.grandTotal.toFixed(2)} MXN
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-surface-container rounded-xl flex items-center gap-3 text-left">
            <span className="material-symbols-outlined text-secondary text-[22px]">
              timer
            </span>
            <p className="text-[13px] leading-[20px] text-on-surface-variant">
              Tiempo estimado de entrega en tu puerta:{' '}
              <strong>35 - 45 minutos</strong> aún tibias.
            </p>
          </div>

          <button
            type="button"
            onClick={onNewOrder}
            className="w-full py-3.5 px-6 rounded-xl bg-primary text-on-primary text-[14px] leading-[20px] font-semibold hover:bg-secondary transition-colors cursor-pointer"
          >
            Hacer Otro Pedido
          </button>
        </div>
      </div>
    </div>
  );
}
