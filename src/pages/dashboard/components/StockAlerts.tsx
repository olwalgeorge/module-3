
import { inventoryItems } from '../../../mocks/inventory';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';
import Button from '../../../components/base/Button';

export default function StockAlerts() {
  const lowStockItems = inventoryItems.filter(item => 
    item.currentStock <= item.minStock || item.currentStock === 0
  );

  const getAlertVariant = (item: typeof inventoryItems[0]) => {
    if (item.currentStock === 0) return 'danger';
    if (item.currentStock <= item.minStock * 0.5) return 'danger';
    return 'warning';
  };

  const getAlertIcon = (item: typeof inventoryItems[0]) => {
    if (item.currentStock === 0) return 'ri-error-warning-line';
    return 'ri-alert-line';
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <i className="ri-alert-line text-red-500 mr-2"></i>
          Stock Alerts
        </h3>
        <Badge variant="danger">{lowStockItems.length}</Badge>
      </div>
      
      {lowStockItems.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <i className="ri-check-line text-4xl text-green-500 mb-2"></i>
          <p>All items are well stocked!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {lowStockItems.slice(0, 5).map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <i className={`${getAlertIcon(item)} text-lg ${
                  item.currentStock === 0 ? 'text-red-500' : 'text-yellow-500'
                }`}></i>
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {item.currentStock} / {item.minStock}
                  </p>
                  <Badge variant={getAlertVariant(item)} size="sm">
                    {item.currentStock === 0 ? 'Out of Stock' : 'Low Stock'}
                  </Badge>
                </div>
                <Button size="sm" variant="primary">
                  <i className="ri-add-line"></i>
                  Restock
                </Button>
              </div>
            </div>
          ))}
          
          {lowStockItems.length > 5 && (
            <div className="text-center pt-2">
              <Button variant="secondary" size="sm">
                View All {lowStockItems.length} Alerts
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
