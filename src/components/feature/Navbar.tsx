
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/' || path === '/dashboard') return 'dashboard';
    if (path === '/inventory') return 'inventory';
    if (path === '/movements') return 'movements';
    if (path === '/reports') return 'reports';
    if (path === '/database') return 'database';
    return 'dashboard';
  };

  const activeTab = getActiveTab();

  const navItems = [
    { id: 'dashboard', path: '/dashboard', label: 'Dashboard', icon: 'ri-dashboard-line' },
    { id: 'inventory', path: '/inventory', label: 'Inventory', icon: 'ri-archive-line' },
    { id: 'movements', path: '/movements', label: 'Movements', icon: 'ri-exchange-line' },
    { id: 'reports', path: '/reports', label: 'Reports', icon: 'ri-bar-chart-line' },
    { id: 'database', path: '/database', label: 'Database', icon: 'ri-database-line' }
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    navigate(item.path);
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="ri-archive-fill text-white text-lg"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-900">InventoryPro</h1>
          </div>
          
          <div className="flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <i className={`${item.icon} mr-2`}></i>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg cursor-pointer">
            <i className="ri-notification-line text-lg"></i>
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg cursor-pointer">
            <i className="ri-user-line text-lg"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
