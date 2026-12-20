import type { CartItem } from '../shopConfig';

export type OrderStatus = 'new' | 'preparing' | 'ready';
export type BankId = 'sber' | 'tbank' | 'alfa' | 'vtb';
export type PaymentMethodId = 'card' | 'sberpay' | 'sbp';

export interface DemoOrderItem {
  name: string;
  details?: string;
  qty: number;
  unitPrice: number;
}

export interface DemoOrder {
  id: string;
  number: string;
  timeLabel: string;
  items: DemoOrderItem[];
  total: number;
  pickupLabel: string;
  readyIn: string;
  paymentMethod: PaymentMethodId;
  paymentLabel: string;
  customerName?: string;
  receiptEmail?: string;
  status: OrderStatus;
}

export interface PendingOrderDraft {
  number: string;
  items: DemoOrderItem[];
  cartItems: CartItem[];
  total: number;
  pickupLabel: string;
  readyIn: string;
  paymentMethod: PaymentMethodId;
  paymentLabel: string;
  customerName: string;
  receiptEmail?: string;
}

export const ORDER_STATUS_META: Record<OrderStatus, { label: string }> = {
  new: { label: 'Новый' },
  preparing: { label: 'Готовится' },
  ready: { label: 'Готов' },
};

export const BANKS: { id: BankId; name: string; schemeLabel: string }[] = [
  { id: 'sber', name: 'СберБанк', schemeLabel: 'СберБанк Онлайн' },
  { id: 'tbank', name: 'Т-Банк', schemeLabel: 'Т-Банк' },
  { id: 'alfa', name: 'Альфа-Банк', schemeLabel: 'Альфа-Банк' },
  { id: 'vtb', name: 'ВТБ', schemeLabel: 'ВТБ Онлайн' },
];

export const SEED_DEMO_ORDERS: DemoOrder[] = [
  {
    id: 'seed-1041',
    number: '1041',
    timeLabel: '14:18',
    items: [
      { name: 'Флэт уайт', details: '200 мл', qty: 1, unitPrice: 310 },
      { name: 'Круассан на сливочном масле', qty: 1, unitPrice: 290 },
    ],
    total: 600,
    pickupLabel: 'На прилавке',
    readyIn: 'через 10 мин',
    paymentMethod: 'sbp',
    paymentLabel: 'СБП',
    customerName: 'Михаил',
    status: 'preparing',
  },
  {
    id: 'seed-1040',
    number: '1040',
    timeLabel: '14:06',
    items: [{ name: 'Воронка V60 · Кения Кириньяга', details: '300 мл', qty: 1, unitPrice: 360 }],
    total: 360,
    pickupLabel: 'За столом №3',
    readyIn: 'через 10 мин',
    paymentMethod: 'sbp',
    paymentLabel: 'СБП',
    customerName: 'Елена',
    status: 'ready',
  },
  {
    id: 'seed-1039',
    number: '1039',
    timeLabel: '13:52',
    items: [
      { name: 'Капучино на зерне недели', details: '300 мл · Овсяное', qty: 2, unitPrice: 350 },
      { name: 'Баскский чизкейк с ванилью', qty: 1, unitPrice: 440 },
    ],
    total: 1140,
    pickupLabel: 'Заберу с собой',
    readyIn: 'через 15 мин',
    paymentMethod: 'card',
    paymentLabel: 'Карта',
    customerName: 'Алексей',
    status: 'ready',
  },
];

export function formatOrderSummary(items: DemoOrderItem[]): string {
  return items.map((item) => (item.qty > 1 ? `${item.name} ×${item.qty}` : item.name)).join(', ');
}

export function formatOrderTime(date = new Date()): string {
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}
