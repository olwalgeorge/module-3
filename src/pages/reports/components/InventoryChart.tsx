
import React, { useState } from 'react';
import Card from '../../../components/base/Card';
import { Button } from '../../../components/base/Button';

interface InventoryChartProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const InventoryChart: React.FC<InventoryChartProps> = ({ dateRange }) => {
  const [chartType, setChartType] = useState<'stock' | 'value' | 'movements'>('stock');

  const chartData = {
    stock: {
      title: 'Stock Levels Over Time',
      description: 'Track inventory quantities across different periods',
      color: 'text-blue-600'
    },
    value: {
      title: 'Inventory Value Trends',
      description: 'Monitor total inventory value changes',
      color: 'text-green-600'
    },
    movements: {
      title: 'Movement Activity',
      description: 'View receiving, picking, and adjustment patterns',
      color: 'text-purple-600'
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{chartData[chartType].title}</h3>
          <p className="text-sm text-gray-600 mt-1">{chartData[chartType].description}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={chartType === 'stock' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChartType('stock')}
          >
            Stock
          </Button>
          <Button
            variant={chartType === 'value' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChartType('value')}
          >
            Value
          </Button>
          <Button
            variant={chartType === 'movements' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChartType('movements')}
          >
            Movements
          </Button>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center mb-4">
        <div className="text-center">
          <i className={`ri-bar-chart-line text-4xl ${chartData[chartType].color} mb-2`}></i>
          <p className="text-gray-600 font-medium">{chartData[chartType].title}</p>
          <p className="text-sm text-gray-500 mt-1">Interactive chart visualization</p>
        </div>
      </div>

      {/* Chart Legend/Summary */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Current Period</span>
          </div>
          <p className="text-lg font-semibold text-gray-900">
            {chartType === 'stock' ? '15,847' : chartType === 'value' ? '$2.8M' : '8,934'}
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <span className="text-sm font-medium text-gray-700">Previous Period</span>
          </div>
          <p className="text-lg font-semibold text-gray-900">
            {chartType === 'stock' ? '15,356' : chartType === 'value' ? '$2.5M' : '7,562'}
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <i className="ri-arrow-up-line text-green-600"></i>
            <span className="text-sm font-medium text-gray-700">Change</span>
          </div>
          <p className="text-lg font-semibold text-green-600">
            {chartType === 'stock' ? '+3.2%' : chartType === 'value' ? '+12.5%' : '+18.3%'}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default InventoryChart;
