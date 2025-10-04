
import React from 'react';
import Card from '../../../components/base/Card';

interface ReportStatsProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const ReportStats: React.FC<ReportStatsProps> = ({ dateRange }) => {
  const stats = [
    {
      title: 'Total Inventory Value',
      value: '$2,847,392',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: 'ri-money-dollar-circle-line',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Total Items',
      value: '15,847',
      change: '+3.2%',
      changeType: 'positive' as const,
      icon: 'ri-archive-line',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Low Stock Items',
      value: '23',
      change: '-15.4%',
      changeType: 'positive' as const,
      icon: 'ri-alert-line',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Stock Turnover Rate',
      value: '4.2x',
      change: '+8.7%',
      changeType: 'positive' as const,
      icon: 'ri-refresh-line',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Total Movements',
      value: '8,934',
      change: '+18.3%',
      changeType: 'positive' as const,
      icon: 'ri-exchange-line',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'Avg. Days to Sell',
      value: '28.5',
      change: '-5.2%',
      changeType: 'positive' as const,
      icon: 'ri-calendar-check-line',
      color: 'text-teal-600',
      bgColor: 'bg-teal-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <i className={`${stat.icon} text-xl ${stat.color}`}></i>
            </div>
            <div className={`flex items-center gap-1 text-sm ${
              stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              <i className={`ri-arrow-${stat.changeType === 'positive' ? 'up' : 'down'}-line`}></i>
              {stat.change}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-600">{stat.title}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ReportStats;
