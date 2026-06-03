export const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: '📦' },
  { id: 'floor', label: 'Floor Cleaning', icon: '🧹' },
  { id: 'toilet', label: 'Toilet & Bathroom', icon: '🚿' },
  { id: 'kitchen', label: 'Kitchen Hygiene', icon: '🍽️' },
  { id: 'laundry', label: 'Laundry & Linen', icon: '👕' },
  { id: 'disinfectant', label: 'Disinfectants', icon: '🧪' },
  { id: 'equipment', label: 'Equipment & Tools', icon: '🛠️' },
  { id: 'paper', label: 'Paper & Disposables', icon: '🧻' },
];

export const PACKAGES = [
  {
    id: 'pkg-hotel',
    name: 'Hotel Cleaning Kit',
    description: 'Complete cleaning solution for hotels — floor cleaner, bathroom cleaner, room freshener, mop set, and gloves.',
    price: 2499,
    originalPrice: 3200,
    icon: '🏨',
    color: '#1a6b3c',
    items: ['Floor Cleaner 5L', 'Bathroom Cleaner 5L', 'Room Freshener x6', 'Microfibre Mop Set', 'Rubber Gloves x10 pairs'],
    tag: 'Most Popular',
  },
  {
    id: 'pkg-office',
    name: 'Office Cleaning Kit',
    description: 'Designed for corporate offices — surface cleaner, glass cleaner, dustbin liners, hand sanitizer, and tissue rolls.',
    price: 1799,
    originalPrice: 2400,
    icon: '🏢',
    color: '#d97706',
    items: ['Surface Cleaner 2L', 'Glass Cleaner 1L', 'Dustbin Liners x100', 'Hand Sanitizer 1L', 'Tissue Rolls x12'],
    tag: 'Office Favourite',
  },
  {
    id: 'pkg-hospital',
    name: 'Hospital Hygiene Kit',
    description: 'Medical-grade hygiene products — disinfectant, floor cleaner, surgical gloves, and waste disposal bags.',
    price: 3299,
    originalPrice: 4200,
    icon: '🏥',
    color: '#0891b2',
    items: ['Disinfectant 10L', 'Floor Cleaner 5L', 'Surgical Gloves x50 pairs', 'Waste Disposal Bags x50', 'Spray Bottles x6'],
    tag: 'Medical Grade',
  },
  {
    id: 'pkg-school',
    name: 'School Cleaning Kit',
    description: 'Safe, child-friendly cleaning products for schools — floor cleaner, hand wash, dustbins, and mop set.',
    price: 1499,
    originalPrice: 1999,
    icon: '🏫',
    color: '#7c3aed',
    items: ['Floor Cleaner 5L', 'Hand Wash 2L', 'Classroom Dustbins x10', 'Mop & Bucket Set', 'Air Freshener x4'],
    tag: 'School Safe',
  },
];

export const PRODUCTS = [
  // Floor Cleaning
  { id: 'p001', name: 'Phenyl Floor Cleaner', brand: 'CleanMax', category: 'floor', unit: '5 Litre Can', price: 320, minQty: 2, stock: 150, sku: 'GM-FL-001', description: 'Heavy-duty phenyl floor cleaner with fresh fragrance. Suitable for tiles, marble, and mosaic floors.' },
  { id: 'p002', name: 'Disinfectant Floor Cleaner', brand: 'HygieneX', category: 'floor', unit: '5 Litre Can', price: 450, minQty: 2, stock: 120, sku: 'GM-FL-002', description: 'Kills 99.9% germs. Ideal for hospitals, hotels, and schools.' },
  { id: 'p003', name: 'Microfibre Mop Set', brand: 'CleanPro', category: 'floor', unit: 'Set of 1', price: 699, minQty: 1, stock: 80, sku: 'GM-FL-003', description: 'Heavy-duty microfibre mop with telescopic handle. Reusable and washable.' },
  { id: 'p004', name: 'Mop Refill Pads', brand: 'CleanPro', category: 'floor', unit: 'Pack of 5', price: 299, minQty: 2, stock: 200, sku: 'GM-FL-004', description: 'Compatible with standard mop handles. Ultra-absorbent microfibre.' },
  { id: 'p005', name: 'Floor Scrubber Brush', brand: 'ScrubMate', category: 'floor', unit: 'Pack of 2', price: 249, minQty: 2, stock: 100, sku: 'GM-FL-005', description: 'Heavy-duty bristle brush for deep floor scrubbing.' },

  // Toilet & Bathroom
  { id: 'p006', name: 'Bathroom Cleaner', brand: 'HygieneX', category: 'toilet', unit: '5 Litre Can', price: 380, minQty: 2, stock: 130, sku: 'GM-BT-001', description: 'Acid-based bathroom cleaner. Removes stains, limescale, and kills germs.' },
  { id: 'p007', name: 'Toilet Cleaner', brand: 'FreshBowl', category: 'toilet', unit: 'Pack of 6 x 500ml', price: 420, minQty: 1, stock: 90, sku: 'GM-BT-002', description: 'Thick gel formula sticks to bowl surface. Kills bacteria and removes stains.' },
  { id: 'p008', name: 'Toilet Brush Set', brand: 'CleanPro', category: 'toilet', unit: 'Pack of 6', price: 599, minQty: 1, stock: 75, sku: 'GM-BT-003', description: 'Durable plastic toilet brush with holder. Suitable for hotels and hospitals.' },
  { id: 'p009', name: 'Urinal Blocks', brand: 'FreshBowl', category: 'toilet', unit: 'Box of 50', price: 350, minQty: 2, stock: 110, sku: 'GM-BT-004', description: 'Para urinal blocks with fragrance. Long-lasting freshness.' },

  // Kitchen Hygiene
  { id: 'p010', name: 'Dishwash Liquid', brand: 'KitchenShine', category: 'kitchen', unit: '5 Litre Can', price: 390, minQty: 2, stock: 160, sku: 'GM-KT-001', description: 'Concentrated formula. Cuts through grease effectively.' },
  { id: 'p011', name: 'Kitchen Degreaser', brand: 'KitchenShine', category: 'kitchen', unit: '2 Litre Bottle', price: 340, minQty: 2, stock: 95, sku: 'GM-KT-002', description: 'Powerful degreaser for commercial kitchens. Food-safe formula.' },
  { id: 'p012', name: 'Stainless Steel Cleaner', brand: 'MetalShine', category: 'kitchen', unit: 'Pack of 4 x 500ml', price: 480, minQty: 1, stock: 70, sku: 'GM-KT-003', description: 'For SS countertops, sinks, and appliances. Leaves no streaks.' },
  { id: 'p013', name: 'Kitchen Wipes', brand: 'WipeRight', category: 'kitchen', unit: 'Pack of 100', price: 220, minQty: 3, stock: 200, sku: 'GM-KT-004', description: 'Multi-surface kitchen wipes. Anti-bacterial formula.' },

  // Laundry & Linen
  { id: 'p014', name: 'Laundry Detergent Powder', brand: 'WashPro', category: 'laundry', unit: '10 kg Bag', price: 950, minQty: 1, stock: 85, sku: 'GM-LN-001', description: 'Heavy-duty washing powder for institutional laundry. Suitable for all fabrics.' },
  { id: 'p015', name: 'Fabric Softener', brand: 'WashPro', category: 'laundry', unit: '5 Litre Can', price: 520, minQty: 1, stock: 60, sku: 'GM-LN-002', description: 'Keeps linen soft and fragrant. Ideal for hotels and hospitals.' },
  { id: 'p016', name: 'Linen Freshener Spray', brand: 'FreshSpace', category: 'laundry', unit: 'Pack of 6 x 300ml', price: 480, minQty: 1, stock: 90, sku: 'GM-LN-003', description: 'Instant freshness for beds, curtains, and upholstery.' },

  // Disinfectants
  { id: 'p017', name: 'Surface Disinfectant Spray', brand: 'HygieneX', category: 'disinfectant', unit: 'Pack of 6 x 500ml', price: 720, minQty: 1, stock: 140, sku: 'GM-DS-001', description: 'Hospital-grade surface disinfectant. Kills 99.99% bacteria and viruses.' },
  { id: 'p018', name: 'Hand Sanitizer', brand: 'SafeHands', category: 'disinfectant', unit: '5 Litre Can', price: 680, minQty: 1, stock: 120, sku: 'GM-DS-002', description: '70% isopropyl alcohol. For refilling dispensers in offices, hospitals, hotels.' },
  { id: 'p019', name: 'Air Freshener', brand: 'FreshSpace', category: 'disinfectant', unit: 'Pack of 12 x 300ml', price: 840, minQty: 1, stock: 100, sku: 'GM-DS-003', description: 'Long-lasting room freshener. Multiple fragrances available.' },
  { id: 'p020', name: 'Bleach / Chlorine Solution', brand: 'HygieneX', category: 'disinfectant', unit: '5 Litre Can', price: 280, minQty: 2, stock: 180, sku: 'GM-DS-004', description: 'Industrial-grade bleach solution. Used for floor disinfection and laundry.' },

  // Equipment & Tools
  { id: 'p021', name: 'Rubber Gloves', brand: 'SafeGrip', category: 'equipment', unit: 'Box of 50 pairs', price: 850, minQty: 1, stock: 90, sku: 'GM-EQ-001', description: 'Heavy-duty rubber gloves for cleaning staff. One size fits most.' },
  { id: 'p022', name: 'Spray Bottles', brand: 'CleanPro', category: 'equipment', unit: 'Pack of 12', price: 480, minQty: 1, stock: 110, sku: 'GM-EQ-002', description: 'Heavy-duty spray bottles with adjustable nozzle. 500ml capacity each.' },
  { id: 'p023', name: 'Mop Bucket with Wringer', brand: 'CleanPro', category: 'equipment', unit: 'Each', price: 1299, minQty: 1, stock: 45, sku: 'GM-EQ-003', description: 'Heavy-duty plastic bucket with side wringer. 16L capacity.' },
  { id: 'p024', name: 'Dustbin Liners', brand: 'PackRight', category: 'equipment', unit: 'Roll of 100', price: 320, minQty: 2, stock: 250, sku: 'GM-EQ-004', description: 'Heavy-duty black dustbin liners. 60x90cm size.' },

  // Paper & Disposables
  { id: 'p025', name: 'Tissue Paper Rolls', brand: 'SoftTouch', category: 'paper', unit: 'Pack of 12', price: 360, minQty: 2, stock: 300, sku: 'GM-PP-001', description: '2-ply soft tissue. Suitable for office, hotel, and hospital bathrooms.' },
  { id: 'p026', name: 'Kitchen Paper Towels', brand: 'SoftTouch', category: 'paper', unit: 'Pack of 6', price: 280, minQty: 2, stock: 220, sku: 'GM-PP-002', description: 'Absorbent kitchen paper towels for commercial kitchens.' },
  { id: 'p027', name: 'Disposable Face Masks', brand: 'SafeGuard', category: 'paper', unit: 'Box of 50', price: 250, minQty: 2, stock: 400, sku: 'GM-PP-003', description: '3-ply surgical masks for cleaning staff. BIS certified.' },
  { id: 'p028', name: 'Disposable Gloves', brand: 'SafeGuard', category: 'paper', unit: 'Box of 100', price: 380, minQty: 1, stock: 200, sku: 'GM-PP-004', description: 'Nitrile disposable gloves. Powder-free, latex-free.' },
];
