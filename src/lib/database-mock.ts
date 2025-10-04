// Mock database implementation for development environment
// This provides the same interface as the real database but uses localStorage

export interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  category: string;
  supplier?: string;
  unit_price?: number;
  stock_quantity: number;
  min_stock_level: number;
  max_stock_level: number;
  location?: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface InventoryMovement {
  id: number;
  item_id: number;
  movement_type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reference_number?: string;
  notes?: string;
  created_at: string;
}

// Mock data storage using localStorage
const STORAGE_KEYS = {
  INVENTORY: 'mock_inventory_items',
  MOVEMENTS: 'mock_inventory_movements',
  INITIALIZED: 'mock_db_initialized'
};

// Sample data
const sampleInventoryItems: Omit<InventoryItem, 'id' | 'created_at' | 'updated_at'>[] = [
  {
    name: 'Wireless Bluetooth Headphones',
    sku: 'WBH-001',
    category: 'Electronics',
    supplier: 'TechCorp',
    unit_price: 99.99,
    stock_quantity: 45,
    min_stock_level: 10,
    max_stock_level: 100,
    location: 'A1-B2',
    status: 'active'
  },
  {
    name: 'Ergonomic Office Chair',
    sku: 'EOC-002',
    category: 'Furniture',
    supplier: 'OfficeMax',
    unit_price: 299.99,
    stock_quantity: 12,
    min_stock_level: 5,
    max_stock_level: 30,
    location: 'B2-C1',
    status: 'active'
  },
  {
    name: 'Stainless Steel Water Bottle',
    sku: 'SSWB-003',
    category: 'Accessories',
    supplier: 'EcoProducts',
    unit_price: 24.99,
    stock_quantity: 8,
    min_stock_level: 15,
    max_stock_level: 50,
    location: 'C3-D2',
    status: 'low_stock'
  }
];

// Initialize mock database
export async function initializeDatabase(): Promise<void> {
  console.log('Initializing mock database...');
  
  // Create empty tables in localStorage
  localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  
  console.log('Mock database initialized successfully');
}

// Seed database with sample data
export async function seedDatabase(): Promise<void> {
  console.log('Seeding mock database...');
  
  const now = new Date().toISOString();
  const inventoryItems: InventoryItem[] = sampleInventoryItems.map((item, index) => ({
    ...item,
    id: index + 1,
    created_at: now,
    updated_at: now
  }));
  
  localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventoryItems));
  
  console.log(`Seeded ${inventoryItems.length} inventory items`);
}

// Get all inventory items
export async function getInventoryItems(): Promise<InventoryItem[]> {
  const items = localStorage.getItem(STORAGE_KEYS.INVENTORY);
  return items ? JSON.parse(items) : [];
}

// Get inventory movements
export async function getInventoryMovements(): Promise<InventoryMovement[]> {
  const movements = localStorage.getItem(STORAGE_KEYS.MOVEMENTS);
  return movements ? JSON.parse(movements) : [];
}

// Record a new inventory movement
export async function recordMovement(
  itemId: number,
  movementType: 'in' | 'out' | 'adjustment',
  quantity: number,
  referenceNumber?: string,
  notes?: string
): Promise<InventoryMovement> {
  const movements = await getInventoryMovements();
  const newId = movements.length > 0 ? Math.max(...movements.map(m => m.id)) + 1 : 1;
  
  const movement: InventoryMovement = {
    id: newId,
    item_id: itemId,
    movement_type: movementType,
    quantity,
    reference_number: referenceNumber,
    notes,
    created_at: new Date().toISOString()
  };
  
  movements.push(movement);
  localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(movements));
  
  // Update inventory quantity
  const items = await getInventoryItems();
  const item = items.find(i => i.id === itemId);
  if (item) {
    switch (movementType) {
      case 'in':
        item.stock_quantity += quantity;
        break;
      case 'out':
        item.stock_quantity = Math.max(0, item.stock_quantity - quantity);
        break;
      case 'adjustment':
        item.stock_quantity = quantity;
        break;
    }
    item.updated_at = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(items));
  }
  
  return movement;
}

// Check if database is initialized
export function isDatabaseInitialized(): boolean {
  return localStorage.getItem(STORAGE_KEYS.INITIALIZED) === 'true';
}
