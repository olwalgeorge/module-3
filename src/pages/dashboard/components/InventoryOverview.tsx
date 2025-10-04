
import { inventoryItems } from '../../../mocks/inventory';
import Card from '../../../components/base/Card';

export default function InventoryOverview() {
  const totalItems = inventoryItems.length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0);
  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minStock).length;
  const outOfStockItems = inventoryItems.filter(item => item.currentStock === 0).length;

  const stats = [
    {
      title: 'Total Items',
      value: totalItems.toLocaleString(),
      icon: 'ri-archive-line',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Value',
      value: `$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: 'ri-money-dollar-circle-line',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Low Stock',
      value: lowStockItems.toString(),
      icon: 'ri-alert-line',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Out of Stock',
      value: outOfStockItems.toString(),
      icon: 'ri-error-warning-line',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} padding="md">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.bgColor} mr-4`}>
              <i className={`${stat.icon} text-xl ${stat.color}`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
