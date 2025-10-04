
import React, { useState } from 'react';
import Navbar from '../../components/feature/Navbar';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';
import { Input } from '../../components/base/Input';
import ReportStats from './components/ReportStats';
import InventoryChart from './components/InventoryChart';
import TopMovingItems from './components/TopMovingItems';
import StockTurnoverReport from './components/StockTurnoverReport';
import ValueAnalysis from './components/ValueAnalysis';
import ExportOptions from './components/ExportOptions';

const ReportsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2024-12-31'
  });
  const [selectedReport, setSelectedReport] = useState('overview');

  const reportTypes = [
    { id: 'overview', name: 'Overview', icon: 'ri-dashboard-line' },
    { id: 'inventory', name: 'Inventory Analysis', icon: 'ri-bar-chart-line' },
    { id: 'movements', name: 'Movement Trends', icon: 'ri-line-chart-line' },
    { id: 'turnover', name: 'Stock Turnover', icon: 'ri-refresh-line' },
    { id: 'value', name: 'Value Analysis', icon: 'ri-money-dollar-circle-line' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
              <p className="text-gray-600 mt-2">Comprehensive inventory insights and performance metrics</p>
            </div>
            <ExportOptions selectedReport={selectedReport} dateRange={dateRange} />
          </div>

          {/* Date Range Filter */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <i className="ri-calendar-line text-gray-500"></i>
                <span className="text-sm font-medium text-gray-700">Date Range:</span>
              </div>
              <Input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                className="w-40"
              />
              <span className="text-gray-500">to</span>
              <Input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                className="w-40"
              />
              <Button variant="primary" size="sm">
                <i className="ri-refresh-line mr-2"></i>
                Update Report
              </Button>
            </div>
          </Card>
        </div>

        {/* Report Type Tabs */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {reportTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedReport(type.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedReport === type.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <i className={type.icon}></i>
                {type.name}
              </button>
            ))}
          </div>
        </div>

        {/* Report Content */}
        <div className="space-y-6">
          {/* Stats Overview - Always visible */}
          <ReportStats dateRange={dateRange} />

          {/* Conditional Report Sections */}
          {(selectedReport === 'overview' || selectedReport === 'inventory') && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InventoryChart dateRange={dateRange} />
              <TopMovingItems dateRange={dateRange} />
            </div>
          )}

          {(selectedReport === 'overview' || selectedReport === 'turnover') && (
            <StockTurnoverReport dateRange={dateRange} />
          )}

          {(selectedReport === 'overview' || selectedReport === 'value') && (
            <ValueAnalysis dateRange={dateRange} />
          )}

          {selectedReport === 'movements' && (
            <div className="grid grid-cols-1 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Movement Trends</h3>
                <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <i className="ri-line-chart-line text-4xl text-gray-400 mb-2"></i>
                    <p className="text-gray-600">Movement trend chart will be displayed here</p>
                    <p className="text-sm text-gray-500 mt-1">Showing daily/weekly/monthly movement patterns</p>
                  </div>
                </div>
              </Card>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Peak Activity Hours</h4>
                    <i className="ri-time-line text-blue-600"></i>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">9:00 AM - 11:00 AM</span>
                      <span className="text-sm font-medium text-gray-900">342 movements</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">2:00 PM - 4:00 PM</span>
                      <span className="text-sm font-medium text-gray-900">298 movements</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">10:00 AM - 12:00 PM</span>
                      <span className="text-sm font-medium text-gray-900">267 movements</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Movement Types</h4>
                    <i className="ri-pie-chart-line text-green-600"></i>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Received</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Picked</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">38%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Adjustments</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">17%</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Top Users</h4>
                    <i className="ri-user-line text-purple-600"></i>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sarah Johnson</span>
                      <span className="text-sm font-medium text-gray-900">156 actions</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Mike Chen</span>
                      <span className="text-sm font-medium text-gray-900">142 actions</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Alex Rodriguez</span>
                      <span className="text-sm font-medium text-gray-900">128 actions</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
