
import Card from '../../../components/base/Card';
import { inventoryItems } from '../../../mocks/inventory';

interface InventoryStatsProps {
  items: typeof inventoryItems;
}

export default function InventoryStats({ items }: InventoryStatsProps) {
  const totalItems = items.length;
  const totalValue = items.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0);
  const lowStockItems = items.filter(item => item.currentStock <= item.minStock && item.currentStock > 0).length;
  const outOfStockItems = items.filter(item => item.currentStock === 0).length;
  const averageStockLevel = items.length > 0 
    ? items.reduce((sum, item) => sum + item.currentStock, 0) / items.length 
    : 0;

  const stats = [
    {
      title: 'Total Items',
      value: totalItems.toLocaleString(),
      icon: 'ri-archive-line',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Total Value',
      value: `$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: 'ri-money-dollar-circle-line',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '+8.2%',
      changeType: 'positive'
    },
    {
      title: 'Low Stock Items',
      value: lowStockItems.toString(),
      icon: 'ri-alert-line',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: '-5%',
      changeType: 'negative'
    },
    {
      title: 'Out of Stock',
      value: outOfStockItems.toString(),
      icon: 'ri-error-warning-line',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      change: '+2',
      changeType: 'neutral'
    },
    {
      title: 'Avg Stock Level',
      value: Math.round(averageStockLevel).toString(),
      icon: 'ri-bar-chart-line',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+3.1%',
      changeType: 'positive'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} padding="md">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor} mr-4`}>
                <i className={`${stat.icon} text-xl ${stat.color}`}></i>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-xs font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' :
                stat.changeType === 'negative' ? 'text-red-600' :
                'text-gray-600'
              }`}>
                {stat.changeType === 'positive' && <i className="ri-arrow-up-line mr-1"></i>}
                {stat.changeType === 'negative' && <i className="ri-arrow-down-line mr-1"></i>}
                {stat.change}
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
