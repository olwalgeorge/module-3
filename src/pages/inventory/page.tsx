
import { useState, useMemo } from 'react';
import Navbar from '../../components/feature/Navbar';
import InventoryTable from './components/InventoryTable';
import InventoryFilters from './components/InventoryFilters';
import InventoryStats from './components/InventoryStats';
import BulkActions from './components/BulkActions';
import { inventoryItems, categories } from '../../mocks/inventory';

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const filteredAndSortedItems = useMemo(() => {
    let filtered = inventoryItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All Categories' || item.category === selectedCategory;
      
      const matchesStock = stockFilter === 'all' ||
                          (stockFilter === 'in-stock' && item.currentStock > item.minStock) ||
                          (stockFilter === 'low-stock' && item.currentStock <= item.minStock && item.currentStock > 0) ||
                          (stockFilter === 'out-of-stock' && item.currentStock === 0);
      
      return matchesSearch && matchesCategory && matchesStock;
    });

    filtered.sort((a, b) => {
      let aValue: any = a[sortBy as keyof typeof a];
      let bValue: any = b[sortBy as keyof typeof b];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, stockFilter, sortBy, sortOrder]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(filteredAndSortedItems.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems(prev => [...prev, itemId]);
    } else {
      setSelectedItems(prev => prev.filter(id => id !== itemId));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
              <p className="text-gray-600 mt-2">
                Manage your inventory items, track stock levels, and perform bulk operations
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
                <i className="ri-download-line mr-2"></i>
                Export
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                <i className="ri-add-line mr-2"></i>
                Add Item
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <InventoryStats items={filteredAndSortedItems} />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <InventoryFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
            stockFilter={stockFilter}
            onStockFilterChange={setStockFilter}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
          />
        </div>

        {/* Bulk Actions */}
        {selectedItems.length > 0 && (
          <div className="mb-6">
            <BulkActions
              selectedCount={selectedItems.length}
              onClearSelection={() => setSelectedItems([])}
            />
          </div>
        )}

        {/* Inventory Table */}
        <InventoryTable
          items={filteredAndSortedItems}
          selectedItems={selectedItems}
          onSelectAll={handleSelectAll}
          onSelectItem={handleSelectItem}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={(field) => {
            if (sortBy === field) {
              setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
            } else {
              setSortBy(field);
              setSortOrder('asc');
            }
          }}
        />
      </div>
    </div>
  );
}
