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
  shelfLocation?: string; // Physical location in shop / godown
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  role: string;
  outstandingBalance: number;
  lastOrderDate: string;
  daysPending?: number;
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

export interface GallaExpense {
  id: string;
  title: string;
  amount: number;
  time: string;
  category: string;
}

export const initialGallaExpenses: GallaExpense[] = [
  { id: "g1", title: "Cutting Chai & Toast (Shop Staff)", amount: 60, time: "10:30 AM", category: "Refreshments" },
  { id: "g2", title: "Tempo Loading Labour (3 Mazdoor)", amount: 150, time: "11:45 AM", category: "Logistics" },
  { id: "g3", title: "Advance Cash to Chotu (Helper)", amount: 500, time: "01:15 PM", category: "Salary Advance" },
];

// Initial Realistic Indian Hardware / Kirana Inventory
export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "Birla White Cement (50kg)",
    category: "Building Supplies",
    stock: 42,
    uom: "50kg bag (bori)",
    aliases: ["birla cement", "white cement", "cement bori", "safed cement"],
    wholesaleCost: 340,
    targetPrice: 390,
    floorPrice: 365,
    lastCostUpdate: "2026-11-20",
    shelfLocation: "Godown Bay 1, Ground Stacks",
  },
  {
    id: "p2",
    name: "Finolex 2.5 sq mm Wire (Red)",
    category: "Electricals",
    stock: 2, // Low stock, triggers substitute pitch
    uom: "90m bundle (lachhi)",
    aliases: ["finolex wire", "finolex 2.5", "bijli taar", "finolex taar"],
    wholesaleCost: 1650,
    targetPrice: 1850,
    floorPrice: 1750,
    lastCostUpdate: "2026-11-15",
    shelfLocation: "Aisle 1, Rack A, Middle Shelf",
  },
  {
    id: "p3",
    name: "Polycab 2.5 sq mm Wire (Alternative)",
    category: "Electricals",
    stock: 18,
    uom: "90m bundle (lachhi)",
    aliases: ["polycab wire", "polycab 2.5", "polycab taar"],
    wholesaleCost: 1600,
    targetPrice: 1810,
    floorPrice: 1720,
    lastCostUpdate: "2026-11-15",
    shelfLocation: "Aisle 1, Rack A, Lower Shelf",
  },
  {
    id: "p4",
    name: "Asian Paints Tractor Emulsion (20L)",
    category: "Paints",
    stock: 15,
    uom: "20L bucket (balti)",
    aliases: ["tractor emulsion", "asian paints", "tractor balti", "safed paint"],
    wholesaleCost: 2600,
    targetPrice: 2950,
    floorPrice: 2800,
    lastCostUpdate: "2026-11-12",
    shelfLocation: "Paint Corner, Rack 4, Top Tier",
  },
  {
    id: "p5",
    name: "Anchor Roma 6A Switch (White)",
    category: "Electricals",
    stock: 120,
    uom: "piece (dibba=20pcs)",
    aliases: ["anchor switch", "roma switch", "6a switch", "bijli switch"],
    wholesaleCost: 22,
    targetPrice: 35,
    floorPrice: 28,
    lastCostUpdate: "2026-11-10",
    shelfLocation: "Front Counter, Shelf 3, Bin #12",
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
    shelfLocation: "Back Godown, Pipe Rack D",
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
    daysPending: 20,
  },
  {
    id: "c2",
    name: "Mishra Electricals",
    phone: "+91 98860 54321",
    role: "Subcontractor",
    outstandingBalance: 6500,
    lastOrderDate: "2026-11-16",
    daysPending: 14,
  },
  {
    id: "c3",
    name: "Ravi Kumar",
    phone: "+91 97410 99887",
    role: "Master Painter",
    outstandingBalance: 3200,
    lastOrderDate: "2026-11-22",
    daysPending: 8,
  },
  {
    id: "c4",
    name: "Suresh Contractor",
    phone: "+91 98440 22114",
    role: "Building Mason",
    outstandingBalance: 8900,
    lastOrderDate: "2026-11-05",
    daysPending: 25,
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
        productName: "Birla White Cement (50kg)",
        quantity: 10,
        unitPrice: 380,
        costPrice: 340,
        total: 3800,
        marginPercent: 10.5,
      }
    ],
    totalAmount: 3800,
    paidAmount: 0,
    balanceDue: 3800,
    marginAverage: 10.5,
    timestamp: "10:14 AM",
    logistics: "SITE_DELIVERY",
  },
  {
    id: "ord_102",
    orderNumber: "FP-102",
    customerName: "Suresh (Walk-in)",
    customerPhone: "+91 98440 22114",
    channel: "WHATSAPP_VOICE",
    status: "CONFIRMED",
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
    logistics: "PICKUP",
  }
];

export const initialAlerts: ProactiveAlert[] = [
  {
    id: "alt_1",
    type: "STOCK_DEPLETION",
    severity: "URGENT",
    title: "Finolex 2.5mm Wire Depleted (2 bundles left)",
    message: "High demand season. 3 contractors called this morning. Suggested reorder: 20 bundles.",
    actionText: "Reorder 20 bundles via Distributor WhatsApp",
    timestamp: "10 mins ago",
  },
  {
    id: "alt_2",
    type: "PRICE_DRIFT",
    severity: "WARNING",
    title: "Cement Wholesale Rate Drift +Rs 15",
    message: "Distributor invoice shows Rs 355/bag (up from Rs 340). Margin Guard auto-bumped floor to Rs 365.",
    actionText: "Accept New Target Price Rs 395",
    timestamp: "1 hr ago",
  },
  {
    id: "alt_3",
    type: "DEBT_AGING",
    severity: "INFO",
    title: "Rajesh Sharma Payment Pending (Rs 12,400 for 20 days)",
    message: "Credit limit approaching (Rs 15,000 max). Send polite WhatsApp voice reminder.",
    actionText: "Send Polite WhatsApp Khata Reminder",
    timestamp: "2 hrs ago",
  }
];
