
import Navbar from '../../components/feature/Navbar';
import InventoryOverview from './components/InventoryOverview';
import QuickSearch from './components/QuickSearch';
import StockAlerts from './components/StockAlerts';
import QuickActions from './components/QuickActions';
import RecentMovements from './components/RecentMovements';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Inventory Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Monitor stock levels, manage inventory, and track movements in real-time
          </p>
        </div>

        {/* Overview Stats */}
        <div className="mb-8">
          <InventoryOverview />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Search */}
            <QuickSearch />
            
            {/* Stock Alerts */}
            <StockAlerts />
            
            {/* Recent Movements */}
            <RecentMovements />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  );
}
