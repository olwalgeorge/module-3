
import { useState } from 'react';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';

interface MovementTableProps {
  movements: any[];
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (field: string) => void;
}

export default function MovementTable({ movements, sortBy, sortOrder, onSort }: MovementTableProps) {
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  const getMovementIcon = (type: string) => {
    switch (type) {
      case 'Received':
        return 'ri-add-circle-line';
      case 'Picked':
        return 'ri-subtract-line';
      case 'Adjustment':
        return 'ri-edit-line';
      case 'Audit':
        return 'ri-search-line';
      default:
        return 'ri-exchange-line';
    }
  };

  const getMovementBadgeVariant = (type: string) => {
    switch (type) {
      case 'Received':
        return 'success';
      case 'Picked':
        return 'info';
      case 'Adjustment':
        return 'warning';
      case 'Audit':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  const getQuantityDisplay = (quantity: number, type: string) => {
    if (type === 'Received') {
      return `+${Math.abs(quantity)}`;
    } else if (type === 'Picked') {
      return `-${Math.abs(quantity)}`;
    }
    return quantity > 0 ? `+${quantity}` : quantity.toString();
  };

  const getQuantityColor = (quantity: number, type: string) => {
    if (type === 'Received' || quantity > 0) {
      return 'text-green-600';
    } else if (type === 'Picked' || quantity < 0) {
      return 'text-red-600';
    }
    return 'text-gray-600';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const toggleRowExpansion = (movementId: string) => {
    setExpandedRows(prev => 
      prev.includes(movementId) 
        ? prev.filter(id => id !== movementId)
        : [...prev, movementId]
    );
  };

  const getSortIcon = (field: string) => {
    if (sortBy !== field) return 'ri-arrow-up-down-line';
    return sortOrder === 'asc' ? 'ri-arrow-up-line' : 'ri-arrow-down-line';
  };

  const columns = [
    { key: 'date', label: 'Date & Time', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'itemName', label: 'Item', sortable: true },
    { key: 'quantity', label: 'Quantity', sortable: true },
    { key: 'reference', label: 'Reference', sortable: true },
    { key: 'user', label: 'User', sortable: true },
    { key: 'actions', label: 'Actions', sortable: false }
  ];

  if (movements.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <i className="ri-history-line text-4xl text-gray-400 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No movements found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                    column.sortable ? 'cursor-pointer hover:bg-gray-50' : ''
                  }`}
                  onClick={() => column.sortable && onSort(column.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.label}</span>
                    {column.sortable && (
                      <i className={`${getSortIcon(column.key)} text-gray-400`}></i>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {movements.map((movement) => (
              <>
                <tr key={movement.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(movement.date)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="p-1 rounded-full bg-gray-100">
                        <i className={`${getMovementIcon(movement.type)} text-sm`}></i>
                      </div>
                      <Badge variant={getMovementBadgeVariant(movement.type)} size="sm">
                        {movement.type}
                      </Badge>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {movement.itemName}
                    </div>
                    <div className="text-sm text-gray-500">
                      ID: {movement.itemId}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${getQuantityColor(movement.quantity, movement.type)}`}>
                      {getQuantityDisplay(movement.quantity, movement.type)}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{movement.reference}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-xs text-gray-600"></i>
                      </div>
                      <span className="text-sm text-gray-900">{movement.user}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => toggleRowExpansion(movement.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 cursor-pointer"
                        title="View Details"
                      >
                        <i className={`ri-${expandedRows.includes(movement.id) ? 'eye-off' : 'eye'}-line`}></i>
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600 cursor-pointer" title="Edit">
                        <i className="ri-edit-line"></i>
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 cursor-pointer" title="Delete">
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  </td>
                </tr>
                {expandedRows.includes(movement.id) && (
                  <tr className="bg-gray-50">
                    <td colSpan={7} className="px-4 py-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">Movement ID:</span>
                          <span className="ml-2 text-gray-600">{movement.id}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Item ID:</span>
                          <span className="ml-2 text-gray-600">{movement.itemId}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Reference:</span>
                          <span className="ml-2 text-gray-600">{movement.reference}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Processed By:</span>
                          <span className="ml-2 text-gray-600">{movement.user}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Quantity Change:</span>
                          <span className={`ml-2 font-medium ${getQuantityColor(movement.quantity, movement.type)}`}>
                            {getQuantityDisplay(movement.quantity, movement.type)}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Timestamp:</span>
                          <span className="ml-2 text-gray-600">{formatDate(movement.date)}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
