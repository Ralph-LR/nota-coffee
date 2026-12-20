/**
 * Все данные кофейни (название, адрес, телефон, рейтинг, меню, фото, модификаторы,
 * КБЖУ, часы работы, акции, ссылки и 152-ФЗ) вынесены в SHOP_CONFIG (./shopConfig.ts).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutGallerySection } from './components/AboutGallerySection';
import { AdminPushNotification } from './components/AdminPushNotification';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BaristaOrdersModal } from './components/BaristaOrdersModal';
import { BookingModal, type ModalTab } from './components/BookingModal';
import { ContactsSection } from './components/ContactsSection';
import { FloatingCartBar } from './components/FloatingCartBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { LiquidGlassDefs } from './components/LiquidGlassDefs';
import { MenuSection } from './components/MenuSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PromoAppSection } from './components/PromoAppSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SbpPaymentModal } from './components/SbpPaymentModal';
import { Toast, type ToastState } from './components/Toast';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useMoscowSchedule } from './hooks/useMoscowSchedule';
import {
  createDefaultCartItem,
  type CartItem,
  type LegalDocId,
  type MenuItem,
} from './shopConfig';
import {
  formatOrderTime,
  SEED_DEMO_ORDERS,
  type DemoOrder,
  type OrderStatus,
  type PendingOrderDraft,
} from './types/orders';

const CART_STORAGE_KEY = 'nota_order_cart_v2';
const ORDERS_STORAGE_KEY = 'nota_demo_orders_v1';

function loadInitialOrders(): DemoOrder[] {
  if (typeof window === 'undefined') return SEED_DEMO_ORDERS;
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!saved) return SEED_DEMO_ORDERS;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) return SEED_DEMO_ORDERS;
    return parsed as DemoOrder[];
  } catch {
    return SEED_DEMO_ORDERS;
  }
}

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartItem =>
        Boolean(x) &&
        typeof x.key === 'string' &&
        typeof x.itemId === 'string' &&
        typeof x.name === 'string' &&
        typeof x.unitPrice === 'number' &&
        typeof x.qty === 'number' &&
        x.qty > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const schedule = useMoscowSchedule();

  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [orders, setOrders] = useState<DemoOrder[]>(loadInitialOrders);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<ModalTab>('booking');
  const [pendingPayment, setPendingPayment] = useState<PendingOrderDraft | null>(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [ordersPanelOpen, setOrdersPanelOpen] = useState(false);
  const [adminNotification, setAdminNotification] = useState<DemoOrder | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocId | null>(null);
  const [promoPrefill, setPromoPrefill] = useState('');
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const adminToastTimerRef = useRef<number | null>(null);

  const anyModalOpen =
    modalOpen ||
    legalDoc !== null ||
    selectedProduct !== null ||
    pendingPayment !== null ||
    ordersPanelOpen;

  // Native smooth anchor scrolling & modal scroll lock
  useLenisScroll(anyModalOpen);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage failure
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage failure
    }
  }, [orders]);

  const showToast = useCallback((message: string, kind: 'success' | 'info' = 'success') => {
    setToast({ message, kind });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (adminToastTimerRef.current) {
        window.clearTimeout(adminToastTimerRef.current);
      }
    };
  }, []);

  const handleAddConfiguredItem = useCallback(
    (incoming: CartItem) => {
      setCartItems((prev) => {
        const idx = prev.findIndex((entry) => entry.key === incoming.key);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + incoming.qty };
          return updated;
        }
        return [...prev, incoming];
      });
      const details = [incoming.volumeLabel, incoming.milkLabel, incoming.syrupLabel]
        .filter(Boolean)
        .join(', ');
      showToast(`«${incoming.name}» (${details}) добавлено`);
    },
    [showToast]
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      handleAddConfiguredItem(createDefaultCartItem(item));
    },
    [handleAddConfiguredItem]
  );

  const handleUpdateItemQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) => (entry.key === key ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleOpenModal = useCallback((tab: ModalTab = 'booking') => {
    setModalTab(tab);
    setModalOpen(true);
  }, []);

  const handleApplyPromoAndOrder = useCallback((code: string) => {
    setPromoPrefill(code);
    setModalTab('preorder');
    setModalOpen(true);
  }, []);

  const nextOrderNumber = useMemo(() => {
    const maxNum = orders.reduce((max, o) => {
      const n = Number.parseInt(o.number, 10);
      return Number.isFinite(n) && n > max ? n : max;
    }, 1041);
    return String(maxNum + 1);
  }, [orders]);

  const handleInitiatePayment = useCallback((draft: PendingOrderDraft) => {
    setModalOpen(false);
    setPaymentConfirmed(false);
    setPendingPayment(draft);
  }, []);

  const handleConfirmDemoPaid = useCallback(() => {
    if (!pendingPayment || paymentConfirmed) return;

    const newOrder: DemoOrder = {
      id: `demo-${Date.now()}`,
      number: pendingPayment.number,
      timeLabel: formatOrderTime(),
      items: pendingPayment.items,
      total: pendingPayment.total,
      pickupLabel: pendingPayment.pickupLabel,
      readyIn: pendingPayment.readyIn,
      paymentMethod: pendingPayment.paymentMethod,
      paymentLabel: pendingPayment.paymentLabel,
      customerName: pendingPayment.customerName,
      receiptEmail: pendingPayment.receiptEmail,
      status: 'new',
    };

    setOrders((prev) => [newOrder, ...prev]);
    handleClearCart();
    setPaymentConfirmed(true);
    setAdminNotification(newOrder);

    if (adminToastTimerRef.current) {
      window.clearTimeout(adminToastTimerRef.current);
    }
    adminToastTimerRef.current = window.setTimeout(() => {
      setAdminNotification(null);
    }, 5000);
  }, [pendingPayment, paymentConfirmed, handleClearCart]);

  const handleClosePaymentModal = useCallback(() => {
    setPendingPayment(null);
    setPaymentConfirmed(false);
  }, []);

  const handleChangeOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  const handleOpenOrdersPanel = useCallback(() => {
    setAdminNotification(null);
    setPendingPayment(null);
    setPaymentConfirmed(false);
    setOrdersPanelOpen(true);
  }, []);

  const { cartCount, cartTotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const entry of cartItems) {
      count += entry.qty;
      total += entry.unitPrice * entry.qty;
    }
    return { cartCount: count, cartTotal: total };
  }, [cartItems]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-transparent text-[#f5f1ec] overflow-x-clip">
        <AmbientBackdrop />
        <LiquidGlassDefs />
        <Header
          cartCount={cartCount}
          isShopOpen={schedule.isShopOpen}
          shopStatusLabel={schedule.shopStatusLabel}
          onOpenModal={handleOpenModal}
        />

        <main>
          <HeroSection
            isShopOpen={schedule.isShopOpen}
            shopStatusLabel={schedule.shopStatusLabel}
          />
          <MenuSection
            cartItems={cartItems}
            onQuickAdd={handleQuickAdd}
            onSelectItem={setSelectedProduct}
          />
          <AboutGallerySection />
          <PromoAppSection
            onNotify={showToast}
            onApplyPromoAndOrder={handleApplyPromoAndOrder}
          />
          <ReviewsSection />
          <ContactsSection
            onOpenLegal={setLegalDoc}
            onOpenOrdersPanel={handleOpenOrdersPanel}
          />
        </main>

        {/* Floating Liquid Glass bottom cart pill */}
        <FloatingCartBar
          count={cartCount}
          total={cartTotal}
          hidden={anyModalOpen}
          onOpen={() => handleOpenModal('preorder')}
        />

        {/* Large glass Product Detail modal */}
        <ProductDetailModal
          item={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddConfiguredItem={handleAddConfiguredItem}
        />

        <BookingModal
          isOpen={modalOpen}
          activeTab={modalTab}
          onTabChange={setModalTab}
          onClose={() => setModalOpen(false)}
          cartItems={cartItems}
          onUpdateItemQty={handleUpdateItemQty}
          onQuickAddItem={handleQuickAdd}
          nextOrderNumber={nextOrderNumber}
          onInitiatePayment={handleInitiatePayment}
          initialPromoCode={promoPrefill}
          onOpenLegal={setLegalDoc}
          onNotify={showToast}
        />

        <SbpPaymentModal
          order={pendingPayment}
          paid={paymentConfirmed}
          onConfirmDemoPaid={handleConfirmDemoPaid}
          onClose={handleClosePaymentModal}
        />

        <BaristaOrdersModal
          isOpen={ordersPanelOpen}
          orders={orders}
          onChangeStatus={handleChangeOrderStatus}
          onClose={() => setOrdersPanelOpen(false)}
        />

        <AdminPushNotification
          order={adminNotification}
          onDismiss={() => setAdminNotification(null)}
          onOpenPanel={handleOpenOrdersPanel}
        />

        <LegalModal docId={legalDoc} onClose={() => setLegalDoc(null)} />

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}
