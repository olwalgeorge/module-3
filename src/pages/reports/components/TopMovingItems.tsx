
import React from 'react';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';

interface TopMovingItemsProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const TopMovingItems: React.FC<TopMovingItemsProps> = ({ dateRange }) => {
  const topItems = [
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      sku: 'WBH-001',
      category: 'Electronics',
      movements: 342,
      trend: 'up',
      trendValue: '+23%',
      value: '$45,890'
    },
    {
      id: 2,
      name: 'Organic Cotton T-Shirt',
      sku: 'OCT-205',
      category: 'Apparel',
      movements: 298,
      trend: 'up',
      trendValue: '+18%',
      value: '$8,940'
    },
    {
      id: 3,
      name: 'Stainless Steel Water Bottle',
      sku: 'SWB-103',
      category: 'Home & Garden',
      movements: 267,
      trend: 'up',
      trendValue: '+15%',
      value: '$6,675'
    },
    {
      id: 4,
      name: 'Yoga Mat Premium',
      sku: 'YMP-089',
      category: 'Sports',
      movements: 234,
      trend: 'down',
      trendValue: '-5%',
      value: '$7,020'
    },
    {
      id: 5,
      name: 'LED Desk Lamp',
      sku: 'LDL-156',
      category: 'Electronics',
      movements: 198,
      trend: 'up',
      trendValue: '+12%',
      value: '$5,940'
    },
    {
      id: 6,
      name: 'Ceramic Coffee Mug Set',
      sku: 'CCM-078',
      category: 'Home & Garden',
      movements: 187,
      trend: 'up',
      trendValue: '+8%',
      value: '$3,740'
    }
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Top Moving Items</h3>
          <p className="text-sm text-gray-600 mt-1">Items with highest movement activity</p>
        </div>
        <Badge variant="secondary">
          <i className="ri-fire-line mr-1"></i>
          Hot Items
        </Badge>
      </div>

      <div className="space-y-4">
        {topItems.map((item, index) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm">
                {index + 1}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{item.name}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-sm text-gray-600">SKU: {item.sku}</span>
                  <Badge variant="outline" size="sm">{item.category}</Badge>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="font-semibold text-gray-900">{item.movements}</p>
                <p className="text-sm text-gray-600">movements</p>
              </div>
              
              <div className="text-right">
                <div className={`flex items-center gap-1 ${
                  item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <i className={`ri-arrow-${item.trend}-line text-sm`}></i>
                  <span className="text-sm font-medium">{item.trendValue}</span>
                </div>
                <p className="text-sm text-gray-600">vs last period</p>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-gray-900">{item.value}</p>
                <p className="text-sm text-gray-600">total value</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Showing top 6 items</span>
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View All Items
            <i className="ri-arrow-right-line ml-1"></i>
          </button>
        </div>
      </div>
    </Card>
  );
};

export default TopMovingItems;
