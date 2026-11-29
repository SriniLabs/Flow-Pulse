export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  uom: string; // e.g. "50kg bag", "bundle (90m)", "coil", "1L can"
  aliases: string[]; // slang terms
  wholesaleCost: number;
  targetPrice: number;
  floorPrice: number; // minimum allowed discount rate
  lastCostUpdate: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  role: string;
  outstandingBalance: number;
  lastOrderDate: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  costPrice: number;
  total: number;
  marginPercent: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  channel: "INBOUND_CALL" | "WHATSAPP_VOICE" | "DESKTOP_FLOW";
  status: "CONFIRMED" | "PENDING_CONFIRMATION" | "PAID" | "DELIVERED";
  items: OrderItem[];
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  marginAverage: number;
  timestamp: string;
  logistics: "PICKUP" | "SITE_DELIVERY";
}

export interface ProactiveAlert {
  id: string;
  type: "STOCK_DEPLETION" | "PRICE_DRIFT" | "DEBT_AGING";
  severity: "URGENT" | "WARNING" | "INFO";
  title: string;
  message: string;
  actionText: string;
  timestamp: string;
}

// Initial Realistic Indian Hardware / Kirana Inventory
export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "Birla White Cement",
    category: "Building Materials",
    stock: 42,
    uom: "50kg bag",
    aliases: ["birla cement", "white cement", "cement katta", "cement bori"],
    wholesaleCost: 340,
    targetPrice: 390,
    floorPrice: 365,
    lastCostUpdate: "2026-11-20",
  },
  {
    id: "p2",
    name: "Finolex 2.5 sq mm Wire",
    category: "Electrical",
    stock: 2, // Low stock on purpose!
    uom: "bundle (90m)",
    aliases: ["finolex wire", "finolex 2.5", "2.5mm wire", "wire bundle", "wire lachhi"],
    wholesaleCost: 1650,
    targetPrice: 1850,
    floorPrice: 1750,
    lastCostUpdate: "2026-11-21",
  },
  {
    id: "p3",
    name: "Polycab 2.5 sq mm Wire (Alternative)",
    category: "Electrical",
    stock: 18,
    uom: "bundle (90m)",
    aliases: ["polycab wire", "polycab 2.5", "alternative wire"],
    wholesaleCost: 1600,
    targetPrice: 1810,
    floorPrice: 1720,
    lastCostUpdate: "2026-11-19",
  },
  {
    id: "p4",
    name: "Asian Paints Tractor Emulsion White",
    category: "Paints",
    stock: 15,
    uom: "20L bucket",
    aliases: ["asian paints", "tractor emulsion", "safed paint", "paint balti", "paint drum"],
    wholesaleCost: 2600,
    targetPrice: 2950,
    floorPrice: 2800,
    lastCostUpdate: "2026-11-15",
  },
  {
    id: "p5",
    name: "Anchor Roma 6A Switch (White)",
    category: "Electrical",
    stock: 120,
    uom: "piece",
    aliases: ["anchor switch", "roma switch", "6a switch", "bijli switch"],
    wholesaleCost: 22,
    targetPrice: 35,
    floorPrice: 28,
    lastCostUpdate: "2026-11-10",
  },
  {
    id: "p6",
    name: "Supreme 1 inch PVC Pipe",
    category: "Plumbing",
    stock: 35,
    uom: "10ft length",
    aliases: ["supreme pipe", "1 inch pipe", "pvc pipe", "nal pipe"],
    wholesaleCost: 160,
    targetPrice: 210,
    floorPrice: 185,
    lastCostUpdate: "2026-11-18",
  }
];

export const initialCustomers: Customer[] = [
  {
    id: "c1",
    name: "Rajesh Sharma",
    phone: "+91 98450 12345",
    role: "Civil Contractor",
    outstandingBalance: 12400,
    lastOrderDate: "2026-11-10",
  },
  {
    id: "c2",
    name: "Mishra Electricals",
    phone: "+91 98860 54321",
    role: "Electrician",
    outstandingBalance: 4800,
    lastOrderDate: "2026-11-14",
  },
  {
    id: "c3",
    name: "Ravi Kumar",
    phone: "+91 97410 99887",
    role: "Painter",
    outstandingBalance: 0,
    lastOrderDate: "2026-11-21",
  }
];

export const initialOrders: Order[] = [
  {
    id: "ord_101",
    orderNumber: "FP-101",
    customerName: "Rajesh Sharma",
    customerPhone: "+91 98450 12345",
    channel: "INBOUND_CALL",
    status: "CONFIRMED",
    items: [
      {
        productId: "p1",
        productName: "Birla White Cement",
        quantity: 10,
        unitPrice: 380,
        costPrice: 340,
        total: 3800,
        marginPercent: 10.5,
      }
    ],
    totalAmount: 3800,
    paidAmount: 3800,
    balanceDue: 0,
    marginAverage: 10.5,
    timestamp: "10:14 AM",
    logistics: "SITE_DELIVERY"
  },
  {
    id: "ord_102",
    orderNumber: "FP-102",
    customerName: "Suresh (Walk-in)",
    customerPhone: "+91 99001 22334",
    channel: "WHATSAPP_VOICE",
    status: "PAID",
    items: [
      {
        productId: "p5",
        productName: "Anchor Roma 6A Switch (White)",
        quantity: 20,
        unitPrice: 32,
        costPrice: 22,
        total: 640,
        marginPercent: 31.2,
      }
    ],
    totalAmount: 640,
    paidAmount: 640,
    balanceDue: 0,
    marginAverage: 31.2,
    timestamp: "11:32 AM",
    logistics: "PICKUP"
  }
];

export const initialAlerts: ProactiveAlert[] = [
  {
    id: "alt_1",
    type: "STOCK_DEPLETION",
    severity: "URGENT",
    title: "Stock Depletion: Finolex 2.5 Wire",
    message: "Stock is down to 2 bundles. Normal weekly requirement: 8 bundles. Distributor Ramesh reorder ready.",
    actionText: "Send WhatsApp PO to Ramesh",
    timestamp: "Just now",
  },
  {
    id: "alt_2",
    type: "DEBT_AGING",
    severity: "WARNING",
    title: "Overdue Credit: Rajesh Sharma",
    message: "₹12,400 has been unpaid for 12 days. Suggested action: Send polite payment reminder with UPI QR.",
    actionText: "Send Respectful Nudge",
    timestamp: "1 hour ago",
  },
  {
    id: "alt_3",
    type: "PRICE_DRIFT",
    severity: "INFO",
    title: "Supplier Price Surge Alert",
    message: "Supreme PVC Pipe wholesale cost increased from ₹145 to ₹160. Target price adjusted to ₹210 (24% margin).",
    actionText: "View Affected Items",
    timestamp: "Yesterday",
  }
];
