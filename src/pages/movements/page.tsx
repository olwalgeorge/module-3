
import { useState, useMemo } from 'react';
import Navbar from '../../components/feature/Navbar';
import MovementFilters from './components/MovementFilters';
import MovementStats from './components/MovementStats';
import MovementTable from './components/MovementTable';
import { stockMovements } from '../../mocks/inventory';

export default function MovementsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [dateRange, setDateRange] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const movementTypes = ['All Types', 'Received', 'Picked', 'Adjustment', 'Audit'];

  const filteredAndSortedMovements = useMemo(() => {
    let filtered = stockMovements.filter(movement => {
      const matchesSearch = movement.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           movement.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           movement.user.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = selectedType === 'All Types' || movement.type === selectedType;
      
      const matchesDate = dateRange === 'all' || (() => {
        const movementDate = new Date(movement.date);
        const now = new Date();
        const daysDiff = Math.floor((now.getTime() - movementDate.getTime()) / (1000 * 60 * 60 * 24));
        
        switch (dateRange) {
          case 'today':
            return daysDiff === 0;
          case 'week':
            return daysDiff <= 7;
          case 'month':
            return daysDiff <= 30;
          default:
            return true;
        }
      })();
      
      return matchesSearch && matchesType && matchesDate;
    });

    filtered.sort((a, b) => {
      let aValue: any = a[sortBy as keyof typeof a];
      let bValue: any = b[sortBy as keyof typeof b];
      
      if (sortBy === 'date') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedType, dateRange, sortBy, sortOrder]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Stock Movements</h1>
              <p className="text-gray-600 mt-2">
                Track all inventory movements including receiving, picking, adjustments, and audits
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap">
                <i className="ri-download-line mr-2"></i>
                Export
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                <i className="ri-add-line mr-2"></i>
                New Movement
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <MovementStats movements={filteredAndSortedMovements} />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <MovementFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            movementTypes={movementTypes}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
          />
        </div>

        {/* Movements Table */}
        <MovementTable
          movements={filteredAndSortedMovements}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={(field) => {
            if (sortBy === field) {
              setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
            } else {
              setSortBy(field);
              setSortOrder('asc');
            }
          }}
        />
      </div>
    </div>
  );
}
