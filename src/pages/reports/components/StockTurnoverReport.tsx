
import React from 'react';
import Card from '../../../components/base/Card';
import Badge from '../../../components/base/Badge';

interface StockTurnoverReportProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const StockTurnoverReport: React.FC<StockTurnoverReportProps> = ({ dateRange }) => {
  const turnoverData = [
    {
      category: 'Electronics',
      turnoverRate: 6.2,
      avgDaysToSell: 18.5,
      totalValue: '$892,340',
      performance: 'excellent',
      trend: 'up',
      trendValue: '+15%'
    },
    {
      category: 'Apparel',
      turnoverRate: 4.8,
      avgDaysToSell: 24.2,
      totalValue: '$456,780',
      performance: 'good',
      trend: 'up',
      trendValue: '+8%'
    },
    {
      category: 'Sports',
      turnoverRate: 3.9,
      avgDaysToSell: 31.5,
      totalValue: '$234,560',
      performance: 'good',
      trend: 'down',
      trendValue: '-3%'
    },
    {
      category: 'Home & Garden',
      turnoverRate: 2.7,
      avgDaysToSell: 45.8,
      totalValue: '$678,920',
      performance: 'average',
      trend: 'up',
      trendValue: '+5%'
    },
    {
      category: 'Books',
      turnoverRate: 1.8,
      avgDaysToSell: 67.3,
      totalValue: '$123,450',
      performance: 'poor',
      trend: 'down',
      trendValue: '-12%'
    },
    {
      category: 'Beauty',
      turnoverRate: 5.1,
      avgDaysToSell: 22.1,
      totalValue: '$345,670',
      performance: 'good',
      trend: 'up',
      trendValue: '+11%'
    }
  ];

  const getPerformanceBadge = (performance: string) => {
    switch (performance) {
      case 'excellent':
        return <Badge variant="success">Excellent</Badge>;
      case 'good':
        return <Badge variant="primary">Good</Badge>;
      case 'average':
        return <Badge variant="secondary">Average</Badge>;
      case 'poor':
        return <Badge variant="danger">Poor</Badge>;
      default:
        return <Badge variant="secondary">-</Badge>;
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Stock Turnover Analysis</h3>
          <p className="text-sm text-gray-600 mt-1">Category-wise inventory turnover performance</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">4.2x</p>
            <p className="text-sm text-gray-600">Overall Turnover</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Turnover Rate</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Avg Days to Sell</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Total Value</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Performance</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Trend</th>
            </tr>
          </thead>
          <tbody>
            {turnoverData.map((item, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <i className="ri-archive-line text-blue-600"></i>
                    </div>
                    <span className="font-medium text-gray-900">{item.category}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="text-lg font-semibold text-gray-900">{item.turnoverRate}x</span>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="text-gray-900">{item.avgDaysToSell} days</span>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="font-medium text-gray-900">{item.totalValue}</span>
                </td>
                <td className="py-4 px-4 text-center">
                  {getPerformanceBadge(item.performance)}
                </td>
                <td className="py-4 px-4 text-center">
                  <div className={`flex items-center justify-center gap-1 ${
                    item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <i className={`ri-arrow-${item.trend}-line`}></i>
                    <span className="font-medium">{item.trendValue}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <i className="ri-trophy-line text-yellow-600"></i>
              <span className="font-medium text-gray-900">Best Performer</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">Electronics</p>
            <p className="text-sm text-gray-600">6.2x turnover rate</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <i className="ri-speed-line text-blue-600"></i>
              <span className="font-medium text-gray-900">Fastest Moving</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">Electronics</p>
            <p className="text-sm text-gray-600">18.5 days avg</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <i className="ri-alert-line text-orange-600"></i>
              <span className="font-medium text-gray-900">Needs Attention</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">Books</p>
            <p className="text-sm text-gray-600">67.3 days avg</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StockTurnoverReport;
