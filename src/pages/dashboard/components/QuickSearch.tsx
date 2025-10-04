
import { useState, useRef, useEffect } from 'react';
import { inventoryItems } from '../../../mocks/inventory';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';

export default function QuickSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLInputElement>(null);

  const filteredItems = inventoryItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 8);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && e.ctrlKey) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      
      if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < filteredItems.length - 1 ? prev + 1 : prev
          );
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
          e.preventDefault();
          handleItemSelect(filteredItems[selectedIndex]);
        } else if (e.key === 'Escape') {
          setIsOpen(false);
          setSelectedIndex(-1);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems]);

  const handleItemSelect = (item: typeof inventoryItems[0]) => {
    setSearchTerm('');
    setIsOpen(false);
    setSelectedIndex(-1);
    // Here you would typically navigate to item details or open a modal
    console.log('Selected item:', item);
  };

  const getStockStatus = (item: typeof inventoryItems[0]) => {
    if (item.currentStock === 0) return { variant: 'danger' as const, label: 'Out of Stock' };
    if (item.currentStock <= item.minStock) return { variant: 'warning' as const, label: 'Low Stock' };
    return { variant: 'success' as const, label: 'In Stock' };
  };

  return (
    <Card>
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Quick Search</h3>
          <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            Ctrl + /
          </div>
        </div>
        
        <div className="relative">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search by name, SKU, or category..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setIsOpen(e.target.value.length > 0);
              setSelectedIndex(-1);
            }}
            onFocus={() => setIsOpen(searchTerm.length > 0)}
            className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          
          {isOpen && filteredItems.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
              {filteredItems.map((item, index) => {
                const status = getStockStatus(item);
                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemSelect(item)}
                    className={`p-4 cursor-pointer border-b border-gray-100 last:border-b-0 hover:bg-gray-50 ${
                      index === selectedIndex ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div>
                            <p className="font-medium text-gray-900">{item.name}</p>
                            <p className="text-sm text-gray-600">
                              {item.sku} • {item.category} • {item.location}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">
                            Stock: {item.currentStock}
                          </p>
                          <p className="text-xs text-gray-500">
                            ${item.unitPrice}
                          </p>
                        </div>
                        <Badge variant={status.variant} size="sm">
                          {status.label}
                        </Badge>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          {isOpen && searchTerm && filteredItems.length === 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4 text-center text-gray-500">
              No items found matching "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
