
import { useState } from 'react';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';
import Button from '../../../components/base/Button';
import { inventoryItems } from '../../../mocks/inventory';

interface InventoryTableProps {
  items: typeof inventoryItems;
  selectedItems: string[];
  onSelectAll: (checked: boolean) => void;
  onSelectItem: (itemId: string, checked: boolean) => void;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (field: string) => void;
}

export default function InventoryTable({
  items,
  selectedItems,
  onSelectAll,
  onSelectItem,
  sortBy,
  sortOrder,
  onSort
}: InventoryTableProps) {
  const [editingStock, setEditingStock] = useState<string | null>(null);
  const [stockValues, setStockValues] = useState<{ [key: string]: number }>({});

  const getStockStatus = (item: typeof inventoryItems[0]) => {
    if (item.currentStock === 0) return { variant: 'danger' as const, label: 'Out of Stock' };
    if (item.currentStock <= item.minStock) return { variant: 'warning' as const, label: 'Low Stock' };
    return { variant: 'success' as const, label: 'In Stock' };
  };

  const handleStockEdit = (itemId: string, currentStock: number) => {
    setEditingStock(itemId);
    setStockValues({ ...stockValues, [itemId]: currentStock });
  };

  const handleStockSave = (itemId: string) => {
    // Here you would typically update the stock in your database
    console.log(`Updating stock for ${itemId} to ${stockValues[itemId]}`);
    setEditingStock(null);
  };

  const handleStockCancel = () => {
    setEditingStock(null);
    setStockValues({});
  };

  const handleQuickAction = (action: string, itemId: string) => {
    console.log(`Performing ${action} on item ${itemId}`);
  };

  const SortableHeader = ({ field, children }: { field: string; children: React.ReactNode }) => (
    <th
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
      onClick={() => onSort(field)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortBy === field && (
          <i className={`ri-arrow-${sortOrder === 'asc' ? 'up' : 'down'}-line text-gray-400`}></i>
        )}
      </div>
    </th>
  );

  return (
    <Card padding="none">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedItems.length === items.length && items.length > 0}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <SortableHeader field="name">Item</SortableHeader>
              <SortableHeader field="sku">SKU</SortableHeader>
              <SortableHeader field="category">Category</SortableHeader>
              <SortableHeader field="currentStock">Stock</SortableHeader>
              <SortableHeader field="unitPrice">Price</SortableHeader>
              <SortableHeader field="location">Location</SortableHeader>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => {
              const status = getStockStatus(item);
              const isEditing = editingStock === item.id;
              
              return (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={(e) => onSelectItem(item.id, e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.supplier}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.sku}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.category}</td>
                  <td className="px-6 py-4">
                    {isEditing ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          value={stockValues[item.id] || 0}
                          onChange={(e) => setStockValues({
                            ...stockValues,
                            [item.id]: parseInt(e.target.value) || 0
                          })}
                          className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          min="0"
                        />
                        <button
                          onClick={() => handleStockSave(item.id)}
                          className="text-green-600 hover:text-green-800 cursor-pointer"
                        >
                          <i className="ri-check-line"></i>
                        </button>
                        <button
                          onClick={handleStockCancel}
                          className="text-red-600 hover:text-red-800 cursor-pointer"
                        >
                          <i className="ri-close-line"></i>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">
                          {item.currentStock}
                        </span>
                        <button
                          onClick={() => handleStockEdit(item.id, item.currentStock)}
                          className="text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                          <i className="ri-edit-line text-xs"></i>
                        </button>
                      </div>
                    )}
                    <div className="text-xs text-gray-500">
                      Min: {item.minStock} | Max: {item.maxStock}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ${item.unitPrice.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.location}</td>
                  <td className="px-6 py-4">
                    <Badge variant={status.variant} size="sm">
                      {status.label}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuickAction('receive', item.id)}
                        className="text-green-600 hover:text-green-800 cursor-pointer"
                        title="Receive Stock"
                      >
                        <i className="ri-add-circle-line"></i>
                      </button>
                      <button
                        onClick={() => handleQuickAction('pick', item.id)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                        title="Pick Stock"
                      >
                        <i className="ri-subtract-line"></i>
                      </button>
                      <button
                        onClick={() => handleQuickAction('audit', item.id)}
                        className="text-purple-600 hover:text-purple-800 cursor-pointer"
                        title="Audit Item"
                      >
                        <i className="ri-search-eye-line"></i>
                      </button>
                      <button
                        onClick={() => handleQuickAction('edit', item.id)}
                        className="text-gray-600 hover:text-gray-800 cursor-pointer"
                        title="Edit Item"
                      >
                        <i className="ri-edit-2-line"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {items.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-archive-line text-4xl text-gray-300 mb-4"></i>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </Card>
  );
}
