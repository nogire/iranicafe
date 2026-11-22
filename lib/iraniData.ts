export type MenuCategory =
  | "All"
  | "Chai & Beverages"
  | "Bun Maska & Bakery"
  | "Eggs & Breakfast"
  | "Mains & Kheema"
  | "Desserts";

export interface IraniMenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  price: number;
  tag?: string;
  featured?: boolean;
  desc: string;
}

export interface Outlet {
  area: string;
  pincode: string;
  address: string;
  phone: string;
  hours: string;
  openHour: number; // 0-23
  closeHour: number; // 24 = midnight, 25.5 = 1:30 AM, 24+24 = 24h
  badge?: string;
}

export const OUTLETS: Outlet[] = [
  {
    area: "Baner",
    pincode: "411045",
    address: "Ground Floor C-I, Emirus Building, Near Syngenta IT Park, Baner, Pune",
    phone: "+91 74200 16286",
    hours: "9:00 AM – 11:30 PM",
    openHour: 9,
    closeHour: 23.5,
    badge: "Near Balewadi",
  },
  {
    area: "Viman Nagar",
    pincode: "411014",
    address: "Shop No 2, Turning Point 2, Opp. Rosary School, Viman Nagar, Pune",
    phone: "+91 74200 53999",
    hours: "6:00 AM – 12:30 AM",
    openHour: 6,
    closeHour: 24.5,
    badge: "Flagship",
  },
  {
    area: "Kharadi (WTC)",
    pincode: "411014",
    address: "World Trade Center, Kharadi, Pune",
    phone: "+91 74200 53997",
    hours: "Opens at 3:00 AM",
    openHour: 3,
    closeHour: 24,
    badge: "3 AM Early Bird",
  },
  {
    area: "Kalyani Nagar",
    pincode: "411006",
    address: "Shop No 2, 10 North Co-op Housing Society, Opp. Pushpak Society, Kalyani Nagar",
    phone: "+91 74200 53996",
    hours: "6:00 AM – 12:00 AM",
    openHour: 6,
    closeHour: 24,
  },
  {
    area: "Magarpatta City",
    pincode: "411013",
    address: "Shop No 3, Konark Icon, Next to Maruti Suzuki Showroom, Magarpatta",
    phone: "+91 74200 16285",
    hours: "6:00 AM – 12:00 AM",
    openHour: 6,
    closeHour: 24,
  },
  {
    area: "Prabhat Road (Deccan)",
    pincode: "411004",
    address: "Cornerstone Premises, Prabhat Rd, Beside Lijjat Papad, Deccan Gymkhana",
    phone: "+91 74200 16286",
    hours: "6:00 AM – 1:30 AM",
    openHour: 6,
    closeHour: 25.5,
  },
  {
    area: "Chandani Chowk (Bavdhan)",
    pincode: "411021",
    address: "Shop A/102 & B/102, Dharmshi Milestone, NDA Road, Chandani Chowk",
    phone: "+91 74200 68074",
    hours: "Open 24 Hours",
    openHour: 0,
    closeHour: 48,
    badge: "24 Hours",
  },
  {
    area: "NIBM Road",
    pincode: "411060",
    address: "Annexe, Royal Heritage Mall, NIBM Road, Pune",
    phone: "+91 74200 16289",
    hours: "6:00 AM – 12:00 AM",
    openHour: 6,
    closeHour: 24,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Chai & Beverages",
  "Bun Maska & Bakery",
  "Eggs & Breakfast",
  "Mains & Kheema",
  "Desserts",
];

export const IRANI_MENU: IraniMenuItem[] = [
  // CHAI & BEVERAGES
  { id: "ch-1", name: "Signature Irani Chai", category: "Chai & Beverages", price: 45, tag: "Iconic", featured: true, desc: "Slow-brewed Assam & Nilgiri tea leaves simmered with rich mawa-reduced milk." },
  { id: "ch-2", name: "Irani Black Tea (Rose & Saffron)", category: "Chai & Beverages", price: 65, desc: "Aromatic Persian black tea leaves infused with rose petals and saffron, served with a date." },
  { id: "ch-3", name: "Shekanjabeen", category: "Chai & Beverages", price: 85, desc: "Traditional Persian mint, lime, and honey-vinegar cooler." },
  { id: "ch-4", name: "Persian Doogh", category: "Chai & Beverages", price: 85, desc: "Chilled whipped yogurt refresher seasoned with dried mountain mint." },
  { id: "ch-5", name: "Classic Filter Coffee", category: "Chai & Beverages", price: 60, desc: "Strong, frothy traditional cafe coffee." },

  // BUN MASKA & BAKERY
  { id: "bm-1", name: "Classic Bun Maska", category: "Bun Maska & Bakery", price: 55, tag: "Bestseller", featured: true, desc: "Freshly baked pillowy sweet bun generously smothered with whipped white butter." },
  { id: "bm-2", name: "Crispy Brun Maska", category: "Bun Maska & Bakery", price: 60, desc: "Crusty hearth-baked broon bread loaded with creamy maska—made for dipping in chai." },
  { id: "bm-3", name: "Bun Maska Jam", category: "Bun Maska & Bakery", price: 65, desc: "Soft Irani bun layered with house butter and mixed fruit jam." },
  { id: "bm-4", name: "Mawa Cake (Slice)", category: "Bun Maska & Bakery", price: 75, tag: "Bakery Fresh", desc: "Rich cardamom-scented Parsi & Irani milk-solid tea cake." },
  { id: "bm-5", name: "Shrewsbury Biscuits (Box)", category: "Bun Maska & Bakery", price: 160, desc: "Pune’s iconic buttery shortbread biscuits baked fresh every morning." },

  // EGGS & BREAKFAST
  { id: "eg-1", name: "Masala Cheese Omelette", category: "Eggs & Breakfast", price: 110, tag: "Morning Favorite", featured: true, desc: "Fluffy three-egg omelette spiced to order with melted cheese and toasted pav." },
  { id: "eg-2", name: "Parsi Akuri on Toast", category: "Eggs & Breakfast", price: 120, desc: "Creamy, spiced scrambled eggs cooked slowly with onions, coriander, and buttered toast." },
  { id: "eg-3", name: "Double Half Fry with Brun", category: "Eggs & Breakfast", price: 95, desc: "Sunny-side-up eggs seasoned with black pepper and served with warm broon." },
  { id: "eg-4", name: "Bun Omelette", category: "Eggs & Breakfast", price: 95, desc: "Fluffy masala omelette tucked inside a butter-toasted Irani bun." },

  // MAINS & KHEEMA
  { id: "mn-1", name: "Chicken Kheema Pav", category: "Mains & Kheema", price: 195, tag: "Must Try", featured: true, desc: "Slow-cooked spiced minced chicken simmered with green peas, served with buttered pav." },
  { id: "mn-2", name: "Chicken Kheema Gotala", category: "Mains & Kheema", price: 225, tag: "Chef Special", featured: true, desc: "Rich minced chicken folded with creamy grated boiled egg and aromatic masala." },
  { id: "mn-3", name: "Authentic Berry Pulao", category: "Mains & Kheema", price: 265, tag: "Signature", featured: true, desc: "Fragrant saffron-lemon rice layered with spiced chicken and tangy Iranian zereshk berries." },
  { id: "mn-4", name: "Mutton Kheema Pav", category: "Mains & Kheema", price: 245, desc: "Traditional slow-braised mutton mince served piping hot with soft pav." },

  // DESSERTS
  { id: "ds-1", name: "Caramel Custard", category: "Desserts", price: 95, tag: "Classic", desc: "Silky baked egg custard topped with dark amber caramel glaze." },
  { id: "ds-2", name: "Baked Cheesecake", category: "Desserts", price: 165, desc: "Creamy house-baked cheesecake slice." },
];