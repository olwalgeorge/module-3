import { sql } from '@vercel/postgres';

// For development, we need to configure the connection manually
// In production (Vercel), the environment variables are automatically available
if (typeof window === 'undefined') {
  // Server-side (Node.js environment)
  // Environment variables are available via process.env
} else {
  // Client-side (browser environment)
  // We need to create a mock or handle this differently
  console.warn('Database operations should ideally run on the server side');
}

// Database connection utility
export const db = sql;

// Initialize database tables
export async function initializeDatabase() {
  try {
    // Create inventory items table
    await sql`
      CREATE TABLE IF NOT EXISTS inventory_items (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        sku VARCHAR(100) UNIQUE NOT NULL,
        category VARCHAR(100) NOT NULL,
        supplier VARCHAR(255),
        unit_price DECIMAL(10, 2),
        stock_quantity INTEGER DEFAULT 0,
        min_stock_level INTEGER DEFAULT 0,
        max_stock_level INTEGER DEFAULT 100,
        location VARCHAR(255),
        status VARCHAR(50) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create inventory movements table
    await sql`
      CREATE TABLE IF NOT EXISTS inventory_movements (
        id SERIAL PRIMARY KEY,
        item_id INTEGER REFERENCES inventory_items(id),
        movement_type VARCHAR(50) NOT NULL, -- 'in', 'out', 'adjustment'
        quantity INTEGER NOT NULL,
        unit_price DECIMAL(10, 2),
        total_value DECIMAL(12, 2),
        reference_number VARCHAR(100),
        notes TEXT,
        user_id VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create suppliers table
    await sql`
      CREATE TABLE IF NOT EXISTS suppliers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        contact_person VARCHAR(255),
        email VARCHAR(255),
        phone VARCHAR(50),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create categories table
    await sql`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    console.log('Database tables initialized successfully');
    return { success: true };
  } catch (error) {
    console.error('Error initializing database:', error);
    return { success: false, error };
  }
}

// Seed database with initial data
export async function seedDatabase() {
  try {
    // Insert sample categories
    await sql`
      INSERT INTO categories (name, description) VALUES
      ('Electronics', 'Electronic devices and components'),
      ('Office Supplies', 'Office and administrative supplies'),
      ('Furniture', 'Office and home furniture'),
      ('Beverages', 'Drinks and refreshments'),
      ('Clothing', 'Apparel and accessories')
      ON CONFLICT (name) DO NOTHING;
    `;

    // Insert sample suppliers
    await sql`
      INSERT INTO suppliers (name, contact_person, email, phone, address) VALUES
      ('Tech Solutions Inc.', 'John Smith', 'john@techsolutions.com', '555-0123', '123 Tech Street, Silicon Valley, CA'),
      ('Office Depot Pro', 'Sarah Johnson', 'sarah@officedepot.com', '555-0456', '456 Business Ave, Denver, CO'),
      ('Furniture World', 'Mike Wilson', 'mike@furnitureworld.com', '555-0789', '789 Furniture Blvd, Austin, TX')
      ON CONFLICT DO NOTHING;
    `;

    // Insert sample inventory items
    await sql`
      INSERT INTO inventory_items (name, sku, category, supplier, unit_price, stock_quantity, min_stock_level, max_stock_level, location, status) VALUES
      ('Wireless Bluetooth Headphones', 'WBH-001', 'Electronics', 'Tech Solutions Inc.', 79.99, 25, 5, 100, 'Warehouse A-1', 'active'),
      ('Ergonomic Office Chair', 'EOC-002', 'Furniture', 'Furniture World', 299.99, 8, 2, 20, 'Warehouse B-2', 'active'),
      ('Stainless Steel Water Bottle', 'SSW-003', 'Beverages', 'Office Depot Pro', 24.99, 50, 10, 200, 'Warehouse A-3', 'active'),
      ('USB-C Hub 7-in-1', 'UCH-004', 'Electronics', 'Tech Solutions Inc.', 49.99, 15, 3, 50, 'Warehouse A-1', 'active'),
      ('Mechanical Keyboard RGB', 'MKR-005', 'Electronics', 'Tech Solutions Inc.', 129.99, 12, 2, 30, 'Warehouse A-1', 'active')
      ON CONFLICT (sku) DO NOTHING;
    `;

    console.log('Database seeded successfully');
    return { success: true };
  } catch (error) {
    console.error('Error seeding database:', error);
    return { success: false, error };
  }
}

// Inventory operations
export async function getInventoryItems() {
  try {
    const result = await sql`
      SELECT * FROM inventory_items 
      ORDER BY created_at DESC
    `;
    return result.rows;
  } catch (error) {
    console.error('Error fetching inventory items:', error);
    throw error;
  }
}

export async function getInventoryMovements() {
  try {
    const result = await sql`
      SELECT m.*, i.name as item_name, i.sku 
      FROM inventory_movements m
      JOIN inventory_items i ON m.item_id = i.id
      ORDER BY m.created_at DESC
      LIMIT 100
    `;
    return result.rows;
  } catch (error) {
    console.error('Error fetching inventory movements:', error);
    throw error;
  }
}

export async function addInventoryItem(item: {
  name: string;
  sku: string;
  category: string;
  supplier?: string;
  unitPrice: number;
  stockQuantity: number;
  minStockLevel: number;
  maxStockLevel: number;
  location?: string;
}) {
  try {
    const result = await sql`
      INSERT INTO inventory_items (name, sku, category, supplier, unit_price, stock_quantity, min_stock_level, max_stock_level, location)
      VALUES (${item.name}, ${item.sku}, ${item.category}, ${item.supplier}, ${item.unitPrice}, ${item.stockQuantity}, ${item.minStockLevel}, ${item.maxStockLevel}, ${item.location})
      RETURNING *
    `;
    return result.rows[0];
  } catch (error) {
    console.error('Error adding inventory item:', error);
    throw error;
  }
}

export async function recordMovement(movement: {
  itemId: number;
  movementType: 'in' | 'out' | 'adjustment';
  quantity: number;
  unitPrice?: number;
  referenceNumber?: string;
  notes?: string;
  userId?: string;
}) {
  try {
    const totalValue = movement.unitPrice ? movement.unitPrice * movement.quantity : 0;
    
    const result = await sql`
      INSERT INTO inventory_movements (item_id, movement_type, quantity, unit_price, total_value, reference_number, notes, user_id)
      VALUES (${movement.itemId}, ${movement.movementType}, ${movement.quantity}, ${movement.unitPrice}, ${totalValue}, ${movement.referenceNumber}, ${movement.notes}, ${movement.userId})
      RETURNING *
    `;

    // Update stock quantity in inventory_items
    const quantityChange = movement.movementType === 'in' ? movement.quantity : 
                          movement.movementType === 'out' ? -movement.quantity : 
                          movement.quantity;

    await sql`
      UPDATE inventory_items 
      SET stock_quantity = stock_quantity + ${quantityChange},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${movement.itemId}
    `;

    return result.rows[0];
  } catch (error) {
    console.error('Error recording movement:', error);
    throw error;
  }
}
