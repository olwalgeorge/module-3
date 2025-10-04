
import Navbar from '../../components/feature/Navbar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to InventoryPro</h1>
          <p className="text-xl text-gray-600 mb-8">
            Your comprehensive inventory management solution
          </p>
          <div className="flex justify-center">
            <button 
              onClick={() => window.location.href = '/dashboard'}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
