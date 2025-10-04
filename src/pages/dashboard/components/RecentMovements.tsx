
import { stockMovements } from '../../../mocks/inventory';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';

export default function RecentMovements() {
  const getMovementIcon = (type: string) => {
    switch (type) {
      case 'Received':
        return 'ri-add-circle-line';
      case 'Picked':
        return 'ri-subtract-line';
      case 'Adjustment':
        return 'ri-edit-line';
      default:
        return 'ri-exchange-line';
    }
  };

  const getMovementColor = (type: string) => {
    switch (type) {
      case 'Received':
        return 'text-green-600';
      case 'Picked':
        return 'text-blue-600';
      case 'Adjustment':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  const getQuantityDisplay = (quantity: number, type: string) => {
    if (type === 'Received') {
      return `+${quantity}`;
    }
    return quantity.toString();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Movements</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {stockMovements.map((movement) => (
          <div key={movement.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg bg-white`}>
                <i className={`${getMovementIcon(movement.type)} ${getMovementColor(movement.type)}`}></i>
              </div>
              <div>
                <p className="font-medium text-gray-900">{movement.itemName}</p>
                <p className="text-sm text-gray-600">
                  {movement.reference} • {movement.user}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={movement.type === 'Received' ? 'success' : movement.type === 'Picked' ? 'info' : 'warning'}
                  size="sm"
                >
                  {getQuantityDisplay(Math.abs(movement.quantity), movement.type)}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {formatDate(movement.date)}
              </p>
            </div>
          </div>
        ))}
        
        {stockMovements.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <i className="ri-history-line text-4xl mb-2"></i>
            <p>No recent movements</p>
          </div>
        )}
      </div>
    </Card>
  );
}
