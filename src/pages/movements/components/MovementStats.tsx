
import Card from '../../../components/base/Card';

interface MovementStatsProps {
  movements: any[];
}

export default function MovementStats({ movements }: MovementStatsProps) {
  const totalMovements = movements.length;
  
  const movementsByType = movements.reduce((acc, movement) => {
    acc[movement.type] = (acc[movement.type] || 0) + 1;
    return acc;
  }, {});

  const totalQuantityIn = movements
    .filter(m => m.type === 'Received')
    .reduce((sum, m) => sum + Math.abs(m.quantity), 0);

  const totalQuantityOut = movements
    .filter(m => m.type === 'Picked')
    .reduce((sum, m) => sum + Math.abs(m.quantity), 0);

  const stats = [
    {
      title: 'Total Movements',
      value: totalMovements.toLocaleString(),
      icon: 'ri-exchange-line',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Items Received',
      value: totalQuantityIn.toLocaleString(),
      icon: 'ri-add-circle-line',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Items Picked',
      value: totalQuantityOut.toLocaleString(),
      icon: 'ri-subtract-line',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Adjustments',
      value: (movementsByType['Adjustment'] || 0).toLocaleString(),
      icon: 'ri-edit-line',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <i className={`${stat.icon} ${stat.color} text-xl`}></i>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
