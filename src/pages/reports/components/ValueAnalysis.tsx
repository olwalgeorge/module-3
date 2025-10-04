
import React from 'react';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';

interface ValueAnalysisProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const ValueAnalysis: React.FC<ValueAnalysisProps> = ({ dateRange }) => {
  const abcAnalysis = [
    {
      category: 'A',
      description: 'High Value Items',
      itemCount: 158,
      percentage: 10,
      totalValue: '$2,277,914',
      valuePercentage: 80,
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      category: 'B',
      description: 'Medium Value Items',
      itemCount: 475,
      percentage: 30,
      totalValue: '$569,478',
      valuePercentage: 15,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      category: 'C',
      description: 'Low Value Items',
      itemCount: 950,
      percentage: 60,
      totalValue: '$142,370',
      valuePercentage: 5,
      color: 'bg-red-500',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const topValueItems = [
    {
      name: 'Professional Camera Kit',
      sku: 'PCK-001',
      unitValue: '$2,499',
      quantity: 45,
      totalValue: '$112,455',
      category: 'A'
    },
    {
      name: 'Gaming Laptop Pro',
      sku: 'GLP-089',
      unitValue: '$1,899',
      quantity: 32,
      totalValue: '$60,768',
      category: 'A'
    },
    {
      name: 'Smart Watch Series X',
      sku: 'SWX-156',
      unitValue: '$599',
      quantity: 78,
      totalValue: '$46,722',
      category: 'A'
    },
    {
      name: 'Wireless Speaker System',
      sku: 'WSS-203',
      unitValue: '$399',
      quantity: 95,
      totalValue: '$37,905',
      category: 'B'
    },
    {
      name: 'Fitness Tracker Elite',
      sku: 'FTE-078',
      unitValue: '$299',
      quantity: 124,
      totalValue: '$37,076',
      category: 'B'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* ABC Analysis */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">ABC Value Analysis</h3>
          <p className="text-sm text-gray-600 mt-1">Inventory categorization by value contribution</p>
        </div>

        <div className="space-y-4 mb-6">
          {abcAnalysis.map((item) => (
            <div key={item.category} className={`p-4 rounded-lg ${item.bgColor}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 ${item.color} rounded-full flex items-center justify-center text-white font-bold`}>
                    {item.category}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.description}</h4>
                    <p className="text-sm text-gray-600">{item.itemCount} items ({item.percentage}%)</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{item.totalValue}</p>
                  <p className={`text-sm font-medium ${item.textColor}`}>{item.valuePercentage}% of total value</p>
                </div>
              </div>
              
              <div className="w-full bg-white rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${item.color}`}
                  style={{ width: `${item.valuePercentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-gray-900">$2,989,762</p>
              <p className="text-sm text-gray-600">Total Inventory Value</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1,583</p>
              <p className="text-sm text-gray-600">Total Items</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Top Value Items */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Highest Value Items</h3>
            <p className="text-sm text-gray-600 mt-1">Items contributing most to inventory value</p>
          </div>
          <Badge variant="primary">
            <i className="ri-star-line mr-1"></i>
            Top Items
          </Badge>
        </div>

        <div className="space-y-4">
          {topValueItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-gray-600">SKU: {item.sku}</span>
                    <Badge 
                      variant={item.category === 'A' ? 'success' : 'secondary'} 
                      size="sm"
                    >
                      Category {item.category}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-gray-900">{item.totalValue}</p>
                <p className="text-sm text-gray-600">{item.unitValue} × {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Top 5 items represent 62% of total value</span>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              View All
              <i className="ri-arrow-right-line ml-1"></i>
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ValueAnalysis;
