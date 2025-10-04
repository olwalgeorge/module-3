
import { useState } from 'react';
import Card from '../../../components/base/Card';
import Button from '../../../components/base/Button';

interface BulkActionsProps {
  selectedCount: number;
  onClearSelection: () => void;
}

export default function BulkActions({ selectedCount, onClearSelection }: BulkActionsProps) {
  const [showActions, setShowActions] = useState(false);

  const handleBulkAction = (action: string) => {
    console.log(`Performing bulk ${action} on ${selectedCount} items`);
    // Here you would implement the actual bulk action logic
    setShowActions(false);
  };

  const bulkActions = [
    { id: 'export', label: 'Export Selected', icon: 'ri-download-line', color: 'text-blue-600' },
    { id: 'update-category', label: 'Update Category', icon: 'ri-folder-line', color: 'text-green-600' },
    { id: 'adjust-stock', label: 'Bulk Stock Adjustment', icon: 'ri-edit-line', color: 'text-purple-600' },
    { id: 'update-location', label: 'Update Location', icon: 'ri-map-pin-line', color: 'text-orange-600' },
    { id: 'delete', label: 'Delete Selected', icon: 'ri-delete-bin-line', color: 'text-red-600' }
  ];

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <i className="ri-checkbox-multiple-line text-blue-600"></i>
            <span className="text-sm font-medium text-gray-900">
              {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
            </span>
          </div>
          
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowActions(!showActions)}
            >
              <i className="ri-more-line mr-2"></i>
              Bulk Actions
              <i className={`ri-arrow-${showActions ? 'up' : 'down'}-s-line ml-2`}></i>
            </Button>
            
            {showActions && (
              <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="py-1">
                  {bulkActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleBulkAction(action.id)}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center cursor-pointer"
                    >
                      <i className={`${action.icon} ${action.color} mr-3`}></i>
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearSelection}
        >
          <i className="ri-close-line mr-2"></i>
          Clear Selection
        </Button>
      </div>
    </Card>
  );
}
