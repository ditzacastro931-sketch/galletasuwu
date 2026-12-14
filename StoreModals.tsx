import { useState, type FormEvent } from 'react';
import { COOKIE_CATALOG } from '../data/cookies';
import type {
  ConfirmedOrder,
  CookieProduct,
  CustomerProfile,
} from '../types/store';
import { ArtisanImage } from './ArtisanImage';

/* 1. Cookie Detail Modal */
interface CookieDetailModalProps {
  cookie: CookieProduct | null;
  onClose: () => void;
  onAdd: (cookie: CookieProduct, qty: number) => void;
}

export function CookieDetailModal({
  cookie,
  onClose,
  onAdd,
}: CookieDetailModalProps) {
  const [qty, setQty] = useState(1);
  if (!cookie) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest max-w-xl w-full rounded-3xl overflow-hidden shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center text-primary hover:bg-surface-container transition-colors shadow-sm cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div className="h-64 w-full bg-surface-container relative">
          <ArtisanImage
            src={cookie.imageUrl}
            alt={cookie.name}
            fallbackLabel={cookie.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-lg bg-surface-container-lowest/95 text-primary font-bold text-[18px] shadow-sm tabular-nums">
            ${cookie.price} MXN
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h3 className="font-display text-[28px] leading-[36px] text-primary font-semibold">
              {cookie.name}
            </h3>
            <p className="text-[15px] leading-[24px] text-on-surface-variant mt-1">
              {cookie.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-surface-container-low p-4 rounded-2xl text-[13px]">
            <div>
              <span className="text-outline block text-[11px] font-bold uppercase tracking-wider">
                Peso Neto
              </span>
              <span className="font-semibold text-primary tabular-nums">
                {cookie.weightGrams} g c/u
              </span>
            </div>
            <div>
              <span className="text-outline block text-[11px] font-bold uppercase tracking-wider">
                Horneado
              </span>
              <span className="font-semibold text-primary">
                {cookie.bakingTime}
              </span>
            </div>
            <div>
              <span className="text-outline block text-[11px] font-bold uppercase tracking-wider">
                Ingrediente Clave
              </span>
              <span className="font-semibold text-primary">
                {cookie.highlightIngredient}
              </span>
            </div>
          </div>

          <p className="text-[13px] text-on-surface-variant">
            <strong className="text-primary">Nota de cata:</strong>{' '}
            {cookie.tastingNotes}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center bg-surface-container-low rounded-xl p-1 border border-outline-variant/30">
              <button
                type="button"
                onClick={() => setQty((q) => (q > 1 ? q - 1 : 1))}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                aria-label="Restar"
              >
                <span className="material-symbols-outlined text-[18px]">
                  remove
                </span>
              </button>
              <span className="w-9 text-center font-bold text-primary tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-primary hover:bg-surface-container cursor-pointer"
                aria-label="Sumar"
              >
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onAdd(cookie, qty);
                setQty(1);
                onClose();
              }}
              className="flex-1 py-3 px-5 rounded-xl bg-primary text-on-primary font-semibold text-[14px] hover:bg-secondary transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">
                add_shopping_cart
              </span>
              <span>Agregar al Pedido</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Quick Order Modal (Pedido Rápido) */
interface QuickOrderModalProps {
  open: boolean;
  onClose: () => void;
  onApplyBundle: (bundle: { cookieId: string; quantity: number }[], label: string) => void;
}

const QUICK_BUNDLES = [
  {
    id: 'clasica-4',
    title: 'Caja Clásica de 4',
    subtitle: '1 de cada sabor de autor recién horneada',
    price: 106,
    badge: 'Ideal para probar',
    items: [
      { cookieId: 'choc-chips', quantity: 1 },
      { cookieId: 'oreo-suprema', quantity: 1 },
      { cookieId: 'red-velvet', quantity: 1 },
      { cookieId: 'smores', quantity: 1 },
    ],
  },
  {
    id: 'degustacion-6',
    title: 'Bandeja Familiar de 6',
    subtitle: '2 Chispas, 2 Oreo Suprema, 1 Red Velvet y 1 Bombón',
    price: 152,
    badge: 'Envío Gratis',
    items: [
      { cookieId: 'choc-chips', quantity: 2 },
      { cookieId: 'oreo-suprema', quantity: 2 },
      { cookieId: 'red-velvet', quantity: 1 },
      { cookieId: 'smores', quantity: 1 },
    ],
  },
  {
    id: 'obrador-12',
    title: 'Caja Obrador de 12',
    subtitle: '3 piezas de cada variedad de la hornada del día',
    price: 318,
    badge: 'Envío Gratis',
    items: COOKIE_CATALOG.map((c) => ({ cookieId: c.id, quantity: 3 })),
  },
];

export function QuickOrderModal({
  open,
  onClose,
  onApplyBundle,
}: QuickOrderModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar pedido rápido"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div>
          <span className="text-[11px] uppercase tracking-wider font-bold text-secondary">
            Selección Directa del Obrador
          </span>
          <h3 className="font-display text-[28px] leading-[36px] text-primary font-semibold mt-1">
            Pedido Rápido
          </h3>
          <p className="text-[14px] text-on-surface-variant mt-1">
            Agrega una de nuestras cajas preseleccionadas en un solo clic.
          </p>
        </div>

        <div className="space-y-3">
          {QUICK_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[12px] text-secondary font-semibold">
                  <span>{bundle.badge}</span>
                </div>
                <h4 className="font-display text-[20px] leading-[26px] text-primary font-semibold">
                  {bundle.title}
                </h4>
                <p className="text-[13px] text-on-surface-variant">
                  {bundle.subtitle}
                </p>
              </div>
              <div className="text-right shrink-0 space-y-2">
                <div className="font-bold text-primary text-[16px] tabular-nums">
                  ${bundle.price} MXN
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onApplyBundle(bundle.items, bundle.title);
                    onClose();
                  }}
                  className="px-4 py-2 rounded-xl bg-primary text-on-primary text-[12px] font-semibold hover:bg-secondary transition-colors cursor-pointer whitespace-nowrap"
                >
                  Agregar Caja
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. Catering & Corporate Inquiry Modal */
interface CateringModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitted: (company: string) => void;
}

export function CateringModal({
  open,
  onClose,
  onSubmitted,
}: CateringModalProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [boxes, setBoxes] = useState('25');
  const [notes, setNotes] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    onSubmitted(company.trim());
    setCompany('');
    setEmail('');
    setBoxes('25');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario de catering"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div>
          <span className="text-[11px] uppercase tracking-wider font-bold text-secondary">
            Eventos &amp; Regalos Corporativos
          </span>
          <h3 className="font-display text-[28px] leading-[36px] text-primary font-semibold mt-1">
            Consultar Catering
          </h3>
          <p className="text-[14px] text-on-surface-variant mt-1">
            Empaques personalizados con sello de cera y nota caligráfica a mano.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] font-semibold text-primary mb-1">
              Nombre o Empresa
            </label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Ej. Estudio Atelier MX"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-[14px] text-primary focus:outline-none focus:border-secondary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-primary mb-1">
                Correo de Contacto
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eventos@empresa.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-[14px] text-primary focus:outline-none focus:border-secondary"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-primary mb-1">
                Cajas Estimadas
              </label>
              <input
                type="number"
                min={5}
                value={boxes}
                onChange={(e) => setBoxes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-[14px] text-primary tabular-nums focus:outline-none focus:border-secondary"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-primary mb-1">
              Detalles del Sello y Mensaje
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Fecha del evento, sabores preferidos o texto para la tarjeta..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-[14px] text-primary focus:outline-none focus:border-secondary resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-xl bg-primary text-on-primary text-[14px] font-semibold hover:bg-secondary transition-colors cursor-pointer"
          >
            Enviar Solicitud al Obrador
          </button>
        </form>
      </div>
    </div>
  );
}

/* 4. Account & Order History Modal */
interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  profile: CustomerProfile;
  onSaveProfile: (profile: CustomerProfile) => void;
  orders: ConfirmedOrder[];
  onRepeatOrder: (order: ConfirmedOrder) => void;
}

export function AccountModal({
  open,
  onClose,
  profile,
  onSaveProfile,
  orders,
  onRepeatOrder,
}: AccountModalProps) {
  const [form, setForm] = useState<CustomerProfile>(profile);

  if (!open) return null;

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest max-w-xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar mi cuenta"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div>
          <span className="text-[11px] uppercase tracking-wider font-bold text-secondary">
            Perfil de Cliente
          </span>
          <h3 className="font-display text-[28px] leading-[36px] text-primary font-semibold mt-1">
            Mi Cuenta &amp; Pedidos
          </h3>
        </div>

        <form onSubmit={handleSave} className="space-y-4 bg-surface-container-low p-5 rounded-2xl">
          <h4 className="font-semibold text-[15px] text-primary">
            Datos de Entrega
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-semibold text-on-surface-variant mb-1">
                Nombre completo
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tu nombre"
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-[13px] text-primary"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-on-surface-variant mb-1">
                Teléfono
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+52 55 0000 0000"
                className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-[13px] text-primary"
              />
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-on-surface-variant mb-1">
              Dirección de entrega habitual
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Calle, número, colonia..."
              className="w-full px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-[13px] text-primary"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-[12px] font-semibold hover:bg-secondary transition-colors cursor-pointer"
            >
              Guardar Preferencias
            </button>
          </div>
        </form>

        <div className="space-y-3">
          <h4 className="font-semibold text-[15px] text-primary">
            Historial Reciente ({orders.length})
          </h4>
          {orders.length === 0 ? (
            <p className="text-[13px] text-on-surface-variant bg-surface-container-low p-4 rounded-xl">
              Aún no has confirmado ningún pedido en esta sesión.
            </p>
          ) : (
            <div className="space-y-2.5">
              {orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="p-4 rounded-2xl bg-surface-container-low flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[13px]">
                      <span className="font-mono font-bold text-primary">
                        {ord.orderId}
                      </span>
                      <span className="text-outline">&middot;</span>
                      <span className="text-on-surface-variant tabular-nums">
                        {ord.totalItems} galletas
                      </span>
                    </div>
                    <p className="text-[12px] text-on-surface-variant mt-0.5">
                      {ord.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                    </p>
                  </div>
                  <div className="text-right shrink-0 space-y-1">
                    <div className="font-bold text-secondary text-[14px] tabular-nums">
                      ${ord.grandTotal.toFixed(2)} MXN
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onRepeatOrder(ord);
                        onClose();
                      }}
                      className="text-[12px] font-semibold text-primary hover:text-secondary underline cursor-pointer"
                    >
                      Repetir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 5. Legal & Shipping Info Modal */
interface LegalModalProps {
  topic: 'legal' | 'envios' | null;
  onClose: () => void;
}

export function LegalModal({ topic, onClose }: LegalModalProps) {
  if (!topic) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar información"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <h3 className="font-display text-[26px] leading-[34px] text-primary font-semibold">
          {topic === 'legal' ? 'Aviso Legal' : 'Envíos y Entregas'}
        </h3>

        {topic === 'legal' ? (
          <div className="space-y-3 text-[13px] leading-[20px] text-on-surface-variant">
            <p>
              <strong>La Galletería Obrador Artesanal</strong> — Calle del Confit
              14, Obrador Central. Contacto: hola@lagalleteria.com.
            </p>
            <p>
              Todas nuestras galletas se hornean diariamente con harina de trigo,
              mantequilla de pastoreo, huevo fresco y chocolate belga. Pueden
              contener trazas de nueces y almendras.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-[13px] leading-[20px] text-on-surface-variant">
            <p>
              <strong>Envío Gratis:</strong> Automático al reunir 5 o más
              galletas en tu pedido. Para pedidos menores de 5 galletas el costo
              de mensajería exprés es de $2.00 MXN.
            </p>
            <p>
              <strong>Tiempos de entrega:</strong> Entre 35 y 45 minutos en
              empaque térmico artesanal para garantizar que lleguen tibias.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
