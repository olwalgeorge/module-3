
export const inventoryItems = [
  {
    id: 'INV-001',
    name: 'Wireless Bluetooth Headphones',
    sku: 'WBH-2024-001',
    category: 'Electronics',
    currentStock: 45,
    minStock: 10,
    maxStock: 100,
    unitPrice: 89.99,
    location: 'A1-B2-C3',
    supplier: 'TechSupply Co.',
    lastUpdated: '2024-01-15T10:30:00Z',
    status: 'In Stock'
  },
  {
    id: 'INV-002',
    name: 'Ergonomic Office Chair',
    sku: 'EOC-2024-002',
    category: 'Furniture',
    currentStock: 8,
    minStock: 15,
    maxStock: 50,
    unitPrice: 299.99,
    location: 'B2-C1-D4',
    supplier: 'Office Solutions Ltd.',
    lastUpdated: '2024-01-14T14:20:00Z',
    status: 'Low Stock'
  },
  {
    id: 'INV-003',
    name: 'Stainless Steel Water Bottle',
    sku: 'SSWB-2024-003',
    category: 'Accessories',
    currentStock: 120,
    minStock: 25,
    maxStock: 200,
    unitPrice: 24.99,
    location: 'C3-D2-E1',
    supplier: 'EcoProducts Inc.',
    lastUpdated: '2024-01-16T09:15:00Z',
    status: 'In Stock'
  },
  {
    id: 'INV-004',
    name: 'Gaming Mechanical Keyboard',
    sku: 'GMK-2024-004',
    category: 'Electronics',
    currentStock: 2,
    minStock: 20,
    maxStock: 80,
    unitPrice: 149.99,
    location: 'A2-B3-C1',
    supplier: 'Gaming Gear Pro',
    lastUpdated: '2024-01-13T16:45:00Z',
    status: 'Critical'
  },
  {
    id: 'INV-005',
    name: 'Organic Cotton T-Shirt',
    sku: 'OCT-2024-005',
    category: 'Clothing',
    currentStock: 75,
    minStock: 30,
    maxStock: 150,
    unitPrice: 29.99,
    location: 'D1-E2-F3',
    supplier: 'Sustainable Fashion Co.',
    lastUpdated: '2024-01-15T11:20:00Z',
    status: 'In Stock'
  },
  {
    id: 'INV-006',
    name: 'LED Desk Lamp',
    sku: 'LDL-2024-006',
    category: 'Electronics',
    currentStock: 0,
    minStock: 12,
    maxStock: 60,
    unitPrice: 79.99,
    location: 'A3-B1-C2',
    supplier: 'Lighting Solutions',
    lastUpdated: '2024-01-12T13:30:00Z',
    status: 'Out of Stock'
  },
  {
    id: 'INV-007',
    name: 'Yoga Exercise Mat',
    sku: 'YEM-2024-007',
    category: 'Sports',
    currentStock: 35,
    minStock: 15,
    maxStock: 100,
    unitPrice: 39.99,
    location: 'E1-F2-G3',
    supplier: 'Fitness World',
    lastUpdated: '2024-01-16T08:45:00Z',
    status: 'In Stock'
  },
  {
    id: 'INV-008',
    name: 'Ceramic Coffee Mug Set',
    sku: 'CCMS-2024-008',
    category: 'Kitchen',
    currentStock: 18,
    minStock: 25,
    maxStock: 75,
    unitPrice: 34.99,
    location: 'F2-G1-H4',
    supplier: 'Kitchen Essentials',
    lastUpdated: '2024-01-14T12:10:00Z',
    status: 'Low Stock'
  }
];

export const stockMovements = [
  {
    id: 'MOV-001',
    itemId: 'INV-001',
    itemName: 'Wireless Bluetooth Headphones',
    type: 'Received',
    quantity: 25,
    date: '2024-01-15T10:30:00Z',
    reference: 'PO-2024-001',
    user: 'John Smith'
  },
  {
    id: 'MOV-002',
    itemId: 'INV-002',
    itemName: 'Ergonomic Office Chair',
    type: 'Picked',
    quantity: -7,
    date: '2024-01-14T14:20:00Z',
    reference: 'SO-2024-045',
    user: 'Sarah Johnson'
  },
  {
    id: 'MOV-003',
    itemId: 'INV-004',
    itemName: 'Gaming Mechanical Keyboard',
    type: 'Adjustment',
    quantity: -3,
    date: '2024-01-13T16:45:00Z',
    reference: 'ADJ-2024-012',
    user: 'Mike Wilson'
  },
  {
    id: 'MOV-004',
    itemId: 'INV-003',
    itemName: 'Stainless Steel Water Bottle',
    type: 'Received',
    quantity: 50,
    date: '2024-01-16T09:15:00Z',
    reference: 'PO-2024-002',
    user: 'Emily Davis'
  },
  {
    id: 'MOV-005',
    itemId: 'INV-005',
    itemName: 'Organic Cotton T-Shirt',
    type: 'Picked',
    quantity: -12,
    date: '2024-01-15T11:20:00Z',
    reference: 'SO-2024-046',
    user: 'David Brown'
  },
  {
    id: 'MOV-006',
    itemId: 'INV-006',
    itemName: 'LED Desk Lamp',
    type: 'Adjustment',
    quantity: -15,
    date: '2024-01-12T13:30:00Z',
    reference: 'ADJ-2024-013',
    user: 'Lisa Anderson'
  },
  {
    id: 'MOV-007',
    itemId: 'INV-007',
    itemName: 'Yoga Exercise Mat',
    type: 'Audit',
    quantity: 0,
    date: '2024-01-16T08:45:00Z',
    reference: 'AUD-2024-001',
    user: 'Robert Taylor'
  },
  {
    id: 'MOV-008',
    itemId: 'INV-008',
    itemName: 'Ceramic Coffee Mug Set',
    type: 'Picked',
    quantity: -5,
    date: '2024-01-14T12:10:00Z',
    reference: 'SO-2024-047',
    user: 'Jennifer White'
  },
  {
    id: 'MOV-009',
    itemId: 'INV-001',
    itemName: 'Wireless Bluetooth Headphones',
    type: 'Picked',
    quantity: -8,
    date: '2024-01-16T15:30:00Z',
    reference: 'SO-2024-048',
    user: 'Michael Garcia'
  },
  {
    id: 'MOV-010',
    itemId: 'INV-002',
    itemName: 'Ergonomic Office Chair',
    type: 'Received',
    quantity: 20,
    date: '2024-01-17T10:00:00Z',
    reference: 'PO-2024-003',
    user: 'Amanda Martinez'
  },
  {
    id: 'MOV-011',
    itemId: 'INV-004',
    itemName: 'Gaming Mechanical Keyboard',
    type: 'Received',
    quantity: 30,
    date: '2024-01-17T14:15:00Z',
    reference: 'PO-2024-004',
    user: 'Christopher Lee'
  },
  {
    id: 'MOV-012',
    itemId: 'INV-006',
    itemName: 'LED Desk Lamp',
    type: 'Received',
    quantity: 25,
    date: '2024-01-18T09:30:00Z',
    reference: 'PO-2024-005',
    user: 'Jessica Rodriguez'
  }
];

export const categories = [
  'All Categories',
  'Electronics',
  'Furniture',
  'Accessories',
  'Clothing',
  'Sports',
  'Kitchen'
];
