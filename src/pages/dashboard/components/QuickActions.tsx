
import { useState } from 'react';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';
import Input from '../../../components/base/Input';

export default function QuickActions() {
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    itemId: '',
    quantity: '',
    reference: '',
    notes: ''
  });

  const actions = [
    {
      id: 'receive',
      title: 'Receive Stock',
      icon: 'ri-add-box-line',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'Add new inventory to stock'
    },
    {
      id: 'pick',
      title: 'Pick Items',
      icon: 'ri-subtract-line',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'Remove items from inventory'
    },
    {
      id: 'audit',
      title: 'Stock Audit',
      icon: 'ri-file-list-line',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      description: 'Perform inventory count'
    },
    {
      id: 'adjust',
      title: 'Adjust Stock',
      icon: 'ri-edit-line',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      description: 'Make stock adjustments'
    }
  ];

  const handleActionClick = (actionId: string) => {
    setActiveAction(activeAction === actionId ? null : actionId);
    setFormData({ itemId: '', quantity: '', reference: '', notes: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Action:', activeAction, 'Data:', formData);
    // Here you would typically send the data to your backend
    setActiveAction(null);
    setFormData({ itemId: '', quantity: '', reference: '', notes: '' });
  };

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => handleActionClick(action.id)}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-md ${
              activeAction === action.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${action.bgColor}`}>
                <i className={`${action.icon} text-lg ${action.color}`}></i>
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">{action.title}</p>
                <p className="text-xs text-gray-600">{action.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeAction && (
        <div className="border-t pt-6">
          <h4 className="font-medium text-gray-900 mb-4">
            {actions.find(a => a.id === activeAction)?.title}
          </h4>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Item ID / SKU"
              placeholder="Enter item ID or SKU"
              value={formData.itemId}
              onChange={(e) => setFormData({ ...formData, itemId: e.target.value })}
              required
            />
            
            <Input
              label="Quantity"
              type="number"
              placeholder="Enter quantity"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              required
            />
            
            <Input
              label="Reference"
              placeholder="PO number, order ID, etc."
              value={formData.reference}
              onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Additional notes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
            
            <div className="flex space-x-3">
              <Button type="submit" variant="primary">
                <i className="ri-check-line"></i>
                Submit
              </Button>
              <Button 
                type="button" 
                variant="secondary"
                onClick={() => setActiveAction(null)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
    </Card>
  );
}
