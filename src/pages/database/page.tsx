import { useState } from 'react';
import Navbar from '../../components/feature/Navbar';

export default function DatabaseSetupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const setupDatabase = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('/api/setup');
      const data = await response.json();

      if (response.ok) {
        setResult('Database initialized and seeded successfully!');
      } else {
        setError(data.error || 'Failed to setup database');
      }
    } catch (err) {
      setError('Network error: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setIsLoading(false);
    }
  };

  const testInventoryAPI = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('/api/inventory');
      const data = await response.json();

      if (response.ok) {
        setResult(`Fetched ${data.length} inventory items from database`);
      } else {
        setError(data.error || 'Failed to fetch inventory');
      }
    } catch (err) {
      setError('Network error: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Database Setup</h1>
          
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-blue-900 mb-2">Setup Instructions</h2>
              <ol className="list-decimal list-inside space-y-2 text-blue-800">
                <li>Go to your Vercel dashboard</li>
                <li>Navigate to your project settings</li>
                <li>Go to the "Storage" tab</li>
                <li>Create a new Postgres database</li>
                <li>Copy the environment variables to your project</li>
                <li>Redeploy your application</li>
                <li>Click "Initialize Database" below</li>
              </ol>
            </div>

            <div className="flex gap-4">
              <button
                onClick={setupDatabase}
                disabled={isLoading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Setting up...' : 'Initialize Database'}
              </button>

              <button
                onClick={testInventoryAPI}
                disabled={isLoading}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Testing...' : 'Test Inventory API'}
              </button>
            </div>

            {result && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Success</h3>
                <p className="text-green-800">{result}</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-red-900 mb-2">Error</h3>
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Database Schema</h3>
              <p className="text-gray-700 mb-3">The setup will create the following tables:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li><strong>inventory_items</strong> - Store product information, stock levels, and metadata</li>
                <li><strong>inventory_movements</strong> - Track all stock movements (in, out, adjustments)</li>
                <li><strong>suppliers</strong> - Manage supplier information</li>
                <li><strong>categories</strong> - Product categorization</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
