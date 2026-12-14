import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutView } from './components/AboutView';
import { CartToast } from './components/CartToast';
import { CheckoutModal } from './components/CheckoutModal';
import { CookieCard } from './components/CookieCard';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OrderPanel } from './components/OrderPanel';
import {
  AccountModal,
  CateringModal,
  CookieDetailModal,
  LegalModal,
  QuickOrderModal,
} from './components/StoreModals';
import { TastingBoxView } from './components/TastingBoxView';
import {
  COOKIE_CATALOG,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_BASE,
} from './data/cookies';
import type {
  ActiveSection,
  CartItem,
  ConfirmedOrder,
  CookieProduct,
  CustomerProfile,
  PackSize,
} from './types/store';

const STORAGE_CART_KEY = 'lagalleteria_cart_v1';
const STORAGE_ORDERS_KEY = 'lagalleteria_orders_v1';
const STORAGE_PROFILE_KEY = 'lagalleteria_profile_v1';
const STORAGE_PACK_KEY = 'lagalleteria_pack_v1';

const DEFAULT_PROFILE: CustomerProfile = {
  name: '',
  phone: '',
  address: '',
  favoriteFlavor: 'Chispas de Chocolate',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('menu');
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_CART_KEY, []),
  );
  const [packSize, setPackSize] = useState<PackSize>(() =>
    readStorage<PackSize>(STORAGE_PACK_KEY, 4),
  );
  const [orders, setOrders] = useState<ConfirmedOrder[]>(() =>
    readStorage<ConfirmedOrder[]>(STORAGE_ORDERS_KEY, []),
  );
  const [profile, setProfile] = useState<CustomerProfile>(() =>
    readStorage<CustomerProfile>(STORAGE_PROFILE_KEY, DEFAULT_PROFILE),
  );
  const [giftNote, setGiftNote] = useState('');

  // UI Overlay states
  const [toastState, setToastState] = useState({
    visible: false,
    title: '',
    description: '',
  });
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null,
  );
  const [inspectedCookie, setInspectedCookie] = useState<CookieProduct | null>(
    null,
  );
  const [quickOrderOpen, setQuickOrderOpen] = useState(false);
  const [cateringOpen, setCateringOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [legalTopic, setLegalTopic] = useState<'legal' | 'envios' | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const menuCatalogRef = useRef<HTMLElement | null>(null);
  const orderPanelRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PACK_KEY, JSON.stringify(packSize));
    } catch {
      // Ignore storage quota issues
    }
  }, [packSize]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues
    }
  }, [profile]);

  const showToast = useCallback((title: string, description: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastState({ visible: true, title, description });
    toastTimerRef.current = window.setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  const handleNavigate = (section: ActiveSection) => {
    setActiveSection(section);
    if (section === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'menu') {
      window.setTimeout(() => {
        menuCatalogRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (cookie: CookieProduct, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cookie.id);
      if (existing) {
        return prev.map((item) =>
          item.id === cookie.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: cookie.id,
          name: cookie.name,
          price: cookie.price,
          quantity,
        },
      ];
    });
    showToast(
      '¡Añadido!',
      `${quantity}x ${cookie.name} sumadas a tu caja.`,
    );
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyBundle = (
    bundle: { cookieId: string; quantity: number }[],
    label: string,
  ) => {
    setCart((prev) => {
      const next = [...prev];
      bundle.forEach(({ cookieId, quantity }) => {
        const product = COOKIE_CATALOG.find((c) => c.id === cookieId);
        if (!product) return;
        const idx = next.findIndex((i) => i.id === cookieId);
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + quantity,
          };
        } else {
          next.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
          });
        }
      });
      return next;
    });
    const totalAdded = bundle.reduce((s, b) => s + b.quantity, 0);
    if (totalAdded === 4 || totalAdded === 6 || totalAdded === 12) {
      setPackSize(totalAdded as PackSize);
    }
    showToast('¡Caja Agregada!', `${label} añadida a tu pedido.`);
  };

  const handleAddAssortment = (
    selections: { cookie: CookieProduct; quantity: number }[],
    chosenPack: PackSize,
    note: string,
  ) => {
    setCart((prev) => {
      const next = [...prev];
      selections.forEach(({ cookie, quantity }) => {
        const idx = next.findIndex((i) => i.id === cookie.id);
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + quantity,
          };
        } else {
          next.push({
            id: cookie.id,
            name: cookie.name,
            price: cookie.price,
            quantity,
          });
        }
      });
      return next;
    });
    setPackSize(chosenPack);
    if (note) setGiftNote(note);
    setActiveSection('menu');
    showToast(
      'Caja Degustación Lista',
      `Se agregaron ${selections.reduce((s, i) => s + i.quantity, 0)} galletas a tu pedido.`,
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const shipping =
      totalItems >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_BASE;
    const grandTotal = subtotal + shipping;
    const randomNum = Math.floor(10000 + Math.random() * 90000);

    const newOrder: ConfirmedOrder = {
      orderId: `#GAL-${randomNum}`,
      createdAt: new Date().toISOString(),
      items: cart,
      totalItems,
      subtotal,
      shipping,
      grandTotal,
      packSize,
      giftNote: giftNote || undefined,
      deliveryAddress: profile.address || undefined,
    };

    setOrders((prev) => [newOrder, ...prev.slice(0, 9)]);
    setConfirmedOrder(newOrder);
    setCartDrawerOpen(false);
  };

  const handleNewOrder = () => {
    setCart([]);
    setGiftNote('');
    setConfirmedOrder(null);
    showToast(
      'Carrito Renovado',
      '¡Listo para seleccionar una nueva tanda!',
    );
  };

  const handleRepeatOrder = (order: ConfirmedOrder) => {
    setCart(order.items);
    setPackSize(order.packSize);
    setActiveSection('menu');
    showToast('Pedido Cargado', `Se restauraron ${order.totalItems} galletas.`);
  };

  const handleOpenCartFromHeader = () => {
    if (
      (activeSection === 'inicio' || activeSection === 'menu') &&
      window.innerWidth >= 1024 &&
      orderPanelRef.current
    ) {
      orderPanelRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return;
    }
    setCartDrawerOpen(true);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        totalCartItems={totalCartItems}
        onOpenQuickOrder={() => setQuickOrderOpen(true)}
        onOpenCart={handleOpenCartFromHeader}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <CartToast
        visible={toastState.visible}
        title={toastState.title}
        description={toastState.description}
      />

      <main className="w-full pt-20 bg-surface flex-1">
        {(activeSection === 'inicio' || activeSection === 'menu') && (
          <div className="flex flex-col w-full">
            <HeroSection
              onExploreMenu={() =>
                menuCatalogRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
            />

            <section
              ref={menuCatalogRef}
              id="catalogo-galletas"
              className="w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20 scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Columna Principal: Galería de Productos (8 cols) */}
                <div className="lg:col-span-8 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        cookie
                      </span>
                      <span className="text-[14px] leading-[20px] text-primary font-bold">
                        Edición Hornada de Hoy
                      </span>
                      <span className="text-on-surface-variant text-[13px] leading-[20px]">
                        (4 Variedades de Autor)
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 text-on-surface-variant text-[13px] leading-[20px]">
                      <span className="material-symbols-outlined text-[18px] text-secondary">
                        verified
                      </span>
                      <span>Mantequilla de Pastoreo</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {COOKIE_CATALOG.map((cookie) => (
                      <CookieCard
                        key={cookie.id}
                        cookie={cookie}
                        onAddToCart={handleAddToCart}
                        onInspectCookie={setInspectedCookie}
                      />
                    ))}
                  </div>

                  {/* Banner de Calidad Artesanal */}
                  <div className="bg-surface-container-high rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="space-y-1">
                      <h3 className="font-display text-[22px] leading-[30px] text-primary font-semibold">
                        ¿Galletas para eventos o regalos de empresa?
                      </h3>
                      <p className="text-[15px] leading-[24px] text-on-surface-variant">
                        Preparamos empaques personalizados con sellos en cera y
                        notas caligráficas a mano.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCateringOpen(true)}
                      className="shrink-0 px-5 py-3 rounded-xl bg-surface text-primary text-[12px] leading-[16px] tracking-[0.04em] font-semibold hover:bg-primary hover:text-on-primary transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      Consultar Catering
                    </button>
                  </div>
                </div>

                {/* Columna Lateral: Panel 'Tu Pedido en Vivo' (4 cols) */}
                <aside
                  ref={orderPanelRef}
                  className="lg:col-span-4 lg:sticky lg:top-28 space-y-6"
                >
                  <OrderPanel
                    items={cart}
                    packSize={packSize}
                    onChangePackSize={setPackSize}
                    onUpdateQty={handleUpdateCartQty}
                    onRemoveItem={handleRemoveCartItem}
                    onCheckout={handleCheckout}
                  />
                </aside>
              </div>
            </section>
          </div>
        )}

        {activeSection === 'nosotros' && (
          <AboutView
            onGoToMenu={() => handleNavigate('menu')}
            onOpenCatering={() => setCateringOpen(true)}
          />
        )}

        {activeSection === 'degustacion' && (
          <TastingBoxView
            initialPackSize={packSize}
            onAddAssortmentToCart={handleAddAssortment}
          />
        )}
      </main>

      <Footer onOpenLegalModal={setLegalTopic} />

      {/* Drawer Lateral de Carrito (Móvil / Otras Pestañas) */}
      {cartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartDrawerOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-surface-container-lowest h-full p-6 shadow-2xl flex flex-col">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Cerrar carrito"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <OrderPanel
                items={cart}
                packSize={packSize}
                onChangePackSize={setPackSize}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onCheckout={handleCheckout}
                inDrawer
              />
            </div>
          </div>
        </div>
      )}

      {/* Modales Interactivos */}
      <CheckoutModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onNewOrder={handleNewOrder}
      />

      {inspectedCookie && (
        <CookieDetailModal
          key={inspectedCookie.id}
          cookie={inspectedCookie}
          onClose={() => setInspectedCookie(null)}
          onAdd={handleAddToCart}
        />
      )}

      <QuickOrderModal
        open={quickOrderOpen}
        onClose={() => setQuickOrderOpen(false)}
        onApplyBundle={handleApplyBundle}
      />

      <CateringModal
        open={cateringOpen}
        onClose={() => setCateringOpen(false)}
        onSubmitted={(company) =>
          showToast(
            'Solicitud Recibida',
            `Nuestro obrador contactará a ${company} muy pronto.`,
          )
        }
      />

      {accountOpen && (
        <AccountModal
          open={accountOpen}
          onClose={() => setAccountOpen(false)}
          profile={profile}
          onSaveProfile={(updated) => {
            setProfile(updated);
            showToast(
              'Perfil Actualizado',
              'Tus datos de entrega han sido guardados.',
            );
          }}
          orders={orders}
          onRepeatOrder={handleRepeatOrder}
        />
      )}

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}
